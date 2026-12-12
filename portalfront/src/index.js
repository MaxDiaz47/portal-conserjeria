import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { I18nextProvider } from "react-i18next";
import i18next from "i18next";

import login_en from "./translations/en/login.json";
import login_es from "./translations/es/login.json";

import header_en from "./translations/en/header.json";
import header_es from "./translations/es/header.json";

import menu_en from "./translations/en/menu.json";
import menu_es from "./translations/es/menu.json";

import visits_en from "./translations/en/visits.json";
import visits_es from "./translations/es/visits.json";

i18next.init({
  interpolatiion: { escapeValue: false },
  lng: "es",
  resources: {
    es: {
      login: login_es,
      header: header_es,
      menu: menu_es,
      visits: visits_es,
    },
    en: {
      login: login_en,
      header: header_en,
      menu: menu_en,
      visits: visits_en,
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <I18nextProvider i18n={i18next}>
      <App />
    </I18nextProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
