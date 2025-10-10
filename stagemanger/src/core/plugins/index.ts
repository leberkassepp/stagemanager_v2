import type { App } from "vue";

import i18n from "./i18n/vue-i18n.ts";
import pinia from "./pinia.ts";
import router from "./router/router.ts";
import vuetify from "./vuetify.ts";

export function usedPlugins(app: App) {
    app.use(vuetify).use(pinia).use(router).use(i18n);
}
