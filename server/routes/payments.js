import { Router } from "express";
import { randomUUID } from "node:crypto";

const router = Router();

const getChapaConfig = () => ({
  secretKey: process.env.CHAPA_SECRET_KEY,
  siteUrl: process.env.SITE_URL,
});

const jsonOrEmpty = async (response) => {
  try {
    return await response.json();
  } catch {
    return {};
  }
};

// POST /api/payments/create-checkout
router.post("/create-checkout", async (req, res) => {
  try {
    const name = String(req.body?.name ?? "").trim();
    const email = String(req.body?.email ?? "").trim();
    const amount = Number(req.body?.amount);

    if (
      !name ||
      name.length > 120 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 ||
      !Number.isSafeInteger(amount) ||
      amount < 1 ||
      amount > 1000000
    ) {
      return res.status(400).json({
        error: "Enter a valid name, email, and whole-number donation amount.",
      });
    }

    const { secretKey, siteUrl } = getChapaConfig();

    if (!secretKey || !siteUrl) {
      console.error("Missing CHAPA_SECRET_KEY or SITE_URL.");
      return res.status(500).json({
        error: "Payment service is not configured.",
      });
    }

    const names = name.split(/\s+/);
    const firstName = names.shift();
    const lastName = names.join(" ") || "Donor";

    const reference =
      "PIDO_DON_" + randomUUID().replaceAll("-", "");

    let returnUrl;

    try {
      const baseUrl = new URL(siteUrl);

      if (
        baseUrl.protocol !== "https:" &&
        baseUrl.hostname !== "localhost"
      ) {
        throw new Error("SITE_URL must use HTTPS.");
      }

      returnUrl = new URL("/", baseUrl);
      returnUrl.searchParams.set("page", "donate");
      returnUrl.searchParams.set("payment", "return");
      returnUrl.searchParams.set("reference", reference);
    } catch {
      console.error("Invalid SITE_URL configuration.");
      return res.status(500).json({
        error: "Payment service is not configured.",
      });
    }

    const chapaResponse = await fetch(
      "https://api.chapa.global/v2/payments/hosted",
      {
        method: "POST",
        signal: AbortSignal.timeout(20000),
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          amount,
          currency: "ETB",
          merchant_reference: reference,
          customer: {
            first_name: firstName,
            last_name: lastName,
            email,
          },
          return_url: returnUrl.toString(),
          meta: {
            organization: "PIDO Ethiopia",
            purpose: "Donation",
          },
        }),
      }
    );

    const result = await jsonOrEmpty(chapaResponse);

    if (!chapaResponse.ok) {
      console.error(
        "Chapa checkout error:",
        chapaResponse.status,
        result?.message ?? result?.error ?? "Unknown error"
      );

      return res.status(502).json({
        error: "Could not create checkout. Please try again.",
      });
    }

    const checkoutUrl = result?.data?.checkout_url;
    let parsedUrl;

    try {
      parsedUrl = new URL(checkoutUrl);
    } catch {
      parsedUrl = null;
    }

    const allowedHosts = [
      "checkout.chapa.global",
      "checkout.chapa.co",
    ];

    if (
      !parsedUrl ||
      parsedUrl.protocol !== "https:" ||
      !allowedHosts.includes(parsedUrl.hostname)
    ) {
      console.error("Chapa returned an invalid checkout URL.");

      return res.status(502).json({
        error: "Chapa returned an invalid checkout URL.",
      });
    }

    return res.json({
      checkout_url: parsedUrl.href,
      reference,
    });
  } catch (error) {
    console.error(
      "Checkout initialization failed:",
      error?.message ?? error
    );

    return res.status(500).json({
      error: "Unable to start payment. Please try again.",
    });
  }
});

// GET /api/payments/verify?reference=...
router.get("/verify", async (req, res) => {
  try {
    const reference = String(req.query.reference ?? "").trim();

    if (!/^PIDO_DON_[a-f0-9]{32}$/i.test(reference)) {
      return res.status(400).json({
        error: "Invalid payment reference.",
      });
    }

    const { secretKey } = getChapaConfig();

    if (!secretKey) {
      return res.status(500).json({
        error: "Payment service is not configured.",
      });
    }

    const chapaResponse = await fetch(
      `https://api.chapa.global/v2/payments/${encodeURIComponent(reference)}/verify`,
      {
        method: "GET",
        signal: AbortSignal.timeout(20000),
        headers: {
          Authorization: `Bearer ${secretKey}`,
          Accept: "application/json",
        },
      }
    );

    const result = await jsonOrEmpty(chapaResponse);

    if (!chapaResponse.ok) {
      console.error(
        "Chapa verification error:",
        chapaResponse.status,
        result?.message ?? result?.error ?? "Unknown error"
      );

      return res.status(502).json({
        error: "Unable to verify payment right now.",
      });
    }

    const payment = result?.data;

    const isPaid =
      result?.status === "success" &&
      payment?.status === "success" &&
      String(payment?.currency ?? "").toUpperCase() === "ETB";

    return res.json({
      reference,
      verified: isPaid,
      status: isPaid ? "success" : payment?.status || "pending",
      message: isPaid
        ? "Payment verified successfully."
        : "Payment has not been confirmed as successful.",
    });
  } catch (error) {
    console.error("Payment verification failed:", error?.message ?? error);

    return res.status(500).json({
      error: "Unable to verify payment. Please try again.",
    });
  }
});

export default router;
