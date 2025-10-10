import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";

import "vuetify/styles";

import { aliases, mdi } from "vuetify/iconsets/mdi";

import "@mdi/font/css/materialdesignicons.css";
import { VDateInput } from "vuetify/labs/components";

const vuetify = createVuetify({
  components: {
    ...components,
    VDateInput,
  },
  directives,
  icons: {
    defaultSet: "mdi",
    aliases,
    sets: { mdi },
  },
  theme: {
    defaultTheme: "light", // Standardmäßig hell
    themes: {
      light: {
        colors: {
          background: "#f5f5f5",
        },
      },
      dark: {
        colors: {
          background: "#121212",
        },
      },
    },
  },
});

export default vuetify;
