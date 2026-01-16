import * as React from "react";
import * as ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Shim for Replit Preview - runtime-error-plugin needs React on window
if (import.meta.env.DEV) {
  (globalThis as any).React = React;
  (globalThis as any).ReactDOM = ReactDOM;
}

// Clear old service worker caches
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    registrations.forEach(registration => {
      registration.unregister();
    });
  });
  caches.keys().then(names => {
    names.forEach(name => {
      caches.delete(name);
    });
  });
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
