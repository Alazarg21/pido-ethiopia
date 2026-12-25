import { useState } from "react";
import {
  loginWithEmail,
  loginWithGoogle,
  registerWithEmail,
  resetPassword,
  getAuthErrorMessage,
} from "../firebase/auth";

function AuthShell({ title, subtitle, children }) {
  return (
    <section className="min-h-[70vh] bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-700 text-2xl font-black text-white shadow-lg">
            P
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
          {children}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Prime for an Inclusive and Developmental Organization
        </p>
      </div>
    </section>
  );
}

function AuthMessage({ message, error }) {
  if (!message && !error) return null;

  return (
    <div
      role="status"
      className={`mb-5 rounded-xl border p-3 text-sm ${
        error
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-emerald-200 bg-emerald-50 text-emerald-800"
      }`}
    >
      {error || message}
    </div>
  );
}

function AuthInput({ label, type = "text", value, onChange, autoComplete }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        required
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
      />
    </label>
  );
}

function AuthButton({ children, disabled, type = "submit", onClick }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="w-full rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {children}
    </button>
  );
}

export function LoginPage({ goToPage, onAuthSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");

    try {
      await loginWithEmail(email.trim(), password);
      onAuthSuccess("Login successful! You are now signed in.");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleLogin = async () => {
    setBusy(true);
    setError("");
    setMessage("");

    try {
      const user = await loginWithGoogle();

      onAuthSuccess(
        `Google sign-in successful! Welcome${user.displayName ? `, ${user.displayName}` : ""}.`
      );
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Welcome Back"
      subtitle="Sign in to your PIDO Ethiopia account."
    >
      <AuthMessage message={message} error={error} />

      <form onSubmit={handleLogin} className="space-y-5">
        <AuthInput
          label="Email Address"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
        />

        <AuthInput
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
        />

        <div className="text-right">
          <button
            type="button"
            onClick={() => goToPage("forgot-password")}
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-900"
          >
            Forgot password?
          </button>
        </div>

        <AuthButton disabled={busy}>
          {busy ? "Please wait..." : "Sign In"}
        </AuthButton>
      </form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs text-slate-400">OR</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <AuthButton
        type="button"
        disabled={busy}
        onClick={handleGoogleLogin}
      >
        Continue with Google
      </AuthButton>

      <p className="mt-6 text-center text-sm text-slate-600">
        Don't have an account?{" "}
        <button
          type="button"
          onClick={() => goToPage("register")}
          className="font-bold text-emerald-700 hover:underline"
        >
          Register
        </button>
      </p>
    </AuthShell>
  );
}

export function RegisterPage({ goToPage, onAuthSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 6) {
      setError("Your password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setBusy(true);

    try {
      await registerWithEmail(
        name.trim(),
        email.trim(),
        password
      );

      onAuthSuccess(
        "Registration successful! You are now signed in. Your account is pending approval."
      );
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Create an Account"
      subtitle="Register to access PIDO Ethiopia account services."
    >
      <AuthMessage message={message} error={error} />

      <form onSubmit={handleRegister} className="space-y-5">
        <AuthInput
          label="Full Name"
          value={name}
          onChange={setName}
          autoComplete="name"
        />

        <AuthInput
          label="Email Address"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
        />

        <AuthInput
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
        />

        <AuthInput
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          autoComplete="new-password"
        />

        <AuthButton disabled={busy}>
          {busy ? "Creating Account..." : "Create Account"}
        </AuthButton>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Already registered?{" "}
        <button
          type="button"
          onClick={() => goToPage("login")}
          className="font-bold text-emerald-700 hover:underline"
        >
          Sign In
        </button>
      </p>
    </AuthShell>
  );
}

export function ForgotPasswordPage({ goToPage }) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");

    try {
      await resetPassword(email.trim());
      setMessage(
        "If an account exists for this address, a password-reset email will be sent."
      );
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Reset Password"
      subtitle="Enter your email address to request a password-reset link."
    >
      <AuthMessage message={message} error={error} />

      <form onSubmit={handleReset} className="space-y-5">
        <AuthInput
          label="Email Address"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
        />

        <AuthButton disabled={busy}>
          {busy ? "Sending..." : "Send Reset Link"}
        </AuthButton>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Remember your password?{" "}
        <button
          type="button"
          onClick={() => goToPage("login")}
          className="font-bold text-emerald-700 hover:underline"
        >
          Back to Login
        </button>
      </p>
    </AuthShell>
  );
}
