import { createI18n } from "vue-i18n";

import i18nLocales from "./locales.ts";

const i18n = createI18n({
    legacy: false,
    locale: "deDE",
    fallbackLocale: "enUS",
    messages: i18nLocales,
});

export default i18n;
