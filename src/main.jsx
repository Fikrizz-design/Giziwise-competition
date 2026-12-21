import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { Provider } from "./store.jsx";
import "./index.css";

// Tangkap event "install" Chrome sedini mungkin, dipakai tombol di Pengaturan.
window.__bip = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); window.__bip = e; window.dispatchEvent(new Event("gw-bip")); });
window.addEventListener("appinstalled", () => { window.__bip = null; window.dispatchEvent(new Event("gw-bip")); });

if ("serviceWorker" in navigator && import.meta.env.PROD) window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));

createRoot(document.getElementById("root")).render(<BrowserRouter><Provider><App/></Provider></BrowserRouter>);
