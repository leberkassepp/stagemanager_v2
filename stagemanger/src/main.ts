import { createApp } from "vue";

import App from "./App.vue";
import { usedPlugins } from "./core/plugins";
import "@/style.css";

const app = createApp(App);

usedPlugins(app);
app.mount("#app");
