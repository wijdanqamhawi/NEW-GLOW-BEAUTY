import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import ar from "./locales/ar.json";

import { useLanguageStore } from "./store/useLanguageStore";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: en,
    },
    ar: {
      translation: ar,
    },
  },

  lng: useLanguageStore.getState().language,

  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
});

useLanguageStore.subscribe((state, previousState) => {
  if (state.language !== previousState.language) {
    i18n.changeLanguage(state.language);
  }
});

export default i18n;