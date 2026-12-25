import { lazy, Suspense, useEffect, useState } from "react";
import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import {
  subscribeToAuthChanges,
  logout,
  getAuthErrorMessage,
} from "./firebase/auth";

// Lazy-load website pages
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Vision = lazy(() => import("./pages/Vision"));
const History = lazy(() => import("./pages/History"));
const Accountability = lazy(() => import("./pages/Accountability"));
const Disability = lazy(() => import("./pages/Disability"));
const Youth = lazy(() => import("./pages/Youth"));
const Education = lazy(() => import("./pages/Education"));
const Wash = lazy(() => import("./pages/Wash"));
const Food = lazy(() => import("./pages/Food"));
const Climate = lazy(() => import("./pages/Climate"));
const Peace = lazy(() => import("./pages/Peace"));
const Impact = lazy(() => import("./pages/Impact"));
const News = lazy(() => import("./pages/News"));
const Contact = lazy(() => import("./pages/Contact"));
const Donate = lazy(() => import("./pages/Donate"));
const Policies = lazy(() => import("./pages/Policies"));
const Governance = lazy(() => import("./pages/Governance"));
const Where = lazy(() => import("./pages/Where"));
const Approaches = lazy(() => import("./pages/Approaches"));
const Humanitarian = lazy(() => import("./pages/Humanitarian"));

// Lazy-load authentication pages
const LoginPage = lazy(() =>
  import("./pages/AuthPages").then((module) => ({
    default: module.LoginPage,
  }))
);

const RegisterPage = lazy(() =>
  import("./pages/AuthPages").then((module) => ({
    default: module.RegisterPage,
  }))
);

const ForgotPasswordPage = lazy(() =>
  import("./pages/AuthPages").then((module) => ({
    default: module.ForgotPasswordPage,
  }))
);


function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("page") === "donate" ? "donate" : "home";
  });

  const [authNotice, setAuthNotice] = useState("");
  const [noticeIsError, setNoticeIsError] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  // Monitor Firebase authentication state.
  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges(
      (user) => {
        console.log(
          "PIDO Firebase authentication state:",
          user ? "SIGNED IN" : "SIGNED OUT"
        );

        setCurrentUser(user);
        setAuthReady(true);
      },
      (error) => {
        console.error("Authentication state error:", error);
        setAuthReady(true);
        setNoticeIsError(true);
        setAuthNotice(getAuthErrorMessage(error));
      }
    );

    return unsubscribe;
  }, []);

  // Handle successful login and registration.
  const handleAuthSuccess = (message) => {
    setCurrentPage("home");
    setNoticeIsError(false);
    setAuthNotice(message);
  };

  // Sign out.
  const handleSignOut = async () => {
    try {
      await logout();
      setCurrentPage("home");
      setNoticeIsError(false);
      setAuthNotice("You have signed out successfully.");
    } catch (error) {
      console.error("Sign-out error:", error);
      setNoticeIsError(true);
      setAuthNotice(getAuthErrorMessage(error));
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Navbar
        currentTab={currentPage}
        goToPage={setCurrentPage}
        currentUser={currentUser}
        authReady={authReady}
        onSignOut={handleSignOut}
      />

      <main>
        {authNotice && (
          <div
            role={noticeIsError ? "alert" : "status"}
            className={`mx-auto mt-6 max-w-md rounded-xl border p-4 text-sm ${
              noticeIsError
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            {authNotice}
          </div>
        )}
        <Suspense
          fallback={
            <div
              className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4 text-sm font-medium text-emerald-700"
              role="status"
            >
              Loading page...
            </div>
          }
        >
        {currentPage === "home" && (
          <Home goToPage={setCurrentPage} />
        )}

        {currentPage === "overview" && (
          <About goToPage={setCurrentPage} />
        )}

        {currentPage === "vision" && <Vision />}

        {currentPage === "approaches" && <Approaches />}

        {currentPage === "history" && <History />}

        {currentPage === "where" && <Where />}

        {currentPage === "accountability" && <Accountability />}

        {currentPage === "policies" && <Policies />}

        {currentPage === "governance" && <Governance />}

        {currentPage === "humanitarian" && <Humanitarian />}

        {currentPage === "disability" && <Disability />}

        {currentPage === "youth" && <Youth />}

        {currentPage === "education" && <Education />}

        {currentPage === "wash" && <Wash />}

        {currentPage === "food" && <Food />}

        {currentPage === "climate" && <Climate />}

        {currentPage === "peace" && <Peace />}

        {currentPage === "impact" && <Impact />}

        {currentPage === "news" && <News />}

        {currentPage === "contact" && <Contact />}

        {currentPage === "donate" && <Donate />}

        {currentPage === "login" && (
          <LoginPage
            goToPage={setCurrentPage}
            onAuthSuccess={handleAuthSuccess}
          />
        )}

        {currentPage === "register" && (
          <RegisterPage
            goToPage={setCurrentPage}
            onAuthSuccess={handleAuthSuccess}
          />
        )}

        {currentPage === "forgot-password" && (
          <ForgotPasswordPage goToPage={setCurrentPage} />
        )}
        </Suspense>
      </main>

      <Footer goToPage={setCurrentPage} />
    </div>
  );
}

export default App;
