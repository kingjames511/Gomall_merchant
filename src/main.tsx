import { StrictMode, useCallback, useState } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { router } from "./router";
import { SplashScreen } from "./components/auth/SplashScreen";
import "./index.css";

const SPLASH_SESSION_KEY = "gomall-splash-seen";

function App() {
  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.sessionStorage.getItem(SPLASH_SESSION_KEY) !== "true";
  });

  const finishSplash = useCallback(() => {
    window.sessionStorage.setItem(SPLASH_SESSION_KEY, "true");
    setShowSplash(false);
  }, []);

  return (
    <>
      <RouterProvider router={router} />
      {showSplash && <SplashScreen onFinished={finishSplash} />}
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
