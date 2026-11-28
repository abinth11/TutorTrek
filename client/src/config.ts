const resolveApiBaseUrl = (): string => {
  const configured = process.env.REACT_APP_API_BASE_URL?.trim();
  if (configured && configured !== "undefined") {
    return configured.replace(/\/+$/, "");
  }

  if (process.env.NODE_ENV !== "production") {
    console.warn(
      "[TutorTrek] REACT_APP_API_BASE_URL is not set in client/.env. Falling back to http://localhost:4000. Restart the dev server after updating client/.env."
    );
    return "http://localhost:4000";
  }

  return "";
};

const CONFIG_KEYS = {
  GOOGLE_AUTH_CLIENT_ID: process.env.REACT_APP_CLIENT_ID?.trim() || "",
  STRIPE_PUBLISHABLE_KEY: process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY?.trim() || "",
  REDIRECT_URI:
    process.env.REACT_APP_REDIRECT_URI?.trim() ||
    (typeof window !== "undefined" ? window.location.origin : ""),
  API_BASE_URL: resolveApiBaseUrl(),
};
export default CONFIG_KEYS;
