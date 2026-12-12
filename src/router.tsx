import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { LoginPage } from "./pages/LoginPage";
import { SignUpPage } from "./pages/SignUpPage";
import { BusinessInformationPage } from "./pages/BusinessInformationPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { VerifyCodePage } from "./pages/VerifyCodePage";
import { NewPasswordPage } from "./pages/NewPasswordPage";
import { accessToken } from "./lib/authApi";

// Recharts + GSAP stay out of the auth bundle.
const DashboardPage = lazy(() =>
  import("./pages/DashboardPage").then((m) => ({ default: m.DashboardPage })),
);

export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/login" replace /> },
  { path: "/login", element: <LoginPage /> },
  {
    path: "/dashboard",
    element: accessToken() ? (
      <Suspense fallback={<div className="min-h-screen bg-dash-bg" aria-busy="true" />}>
        <DashboardPage />
      </Suspense>
    ) : (
      <Navigate to="/login" replace />
    ),
  },
  { path: "/signup", element: <SignUpPage /> },
  { path: "/signup/business-information", element: <BusinessInformationPage /> },
  { path: "/forgot-password", element: <ForgotPasswordPage /> },
  { path: "/forgot-password/verify", element: <VerifyCodePage mode="reset" /> },
  { path: "/forgot-password/reset", element: <NewPasswordPage /> },
  { path: "/signup/verify", element: <VerifyCodePage mode="signup" /> },
  { path: "*", element: <Navigate to="/login" replace /> },
]);
