import TheMain from "../components/TheMain.vue";
import type { CustomRoute } from "../plugins/router/router.ts";

export const HOME_ROUTE = "/";
export const HOME_ROUTE_TITLE = "Home";

export const homeRoute: CustomRoute = {
  path: HOME_ROUTE,
  name: "home",
  component: TheMain,
  meta: {
    title: HOME_ROUTE_TITLE,
  },
  icon: "mdi-home",
  props: false,
};
