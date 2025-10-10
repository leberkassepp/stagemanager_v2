import TheLocations from "./TheLocations.vue";
import type { CustomRoute } from "../../../core/plugins/router/router.ts";
import TheLocationDetails from "./thelocationdetails/TheLocationDetails.vue";

export const LOCATIONS_ROUTE = "/locations";
export const LOCATIONS_ROUTE_TITLE = "Locations";
export const LOCATIONS_ROUTE_NAME = "Locations";

export const locationsRoute: CustomRoute = {
  path: LOCATIONS_ROUTE,
  name: LOCATIONS_ROUTE_NAME,
  component: TheLocations,
  meta: {
    title: LOCATIONS_ROUTE_TITLE,
  },
  icon: "mdi-stadium",
  props: false,
};

export const LOCATION_ROUTE = "/location/:id";
export const LOCATION_ROUTE_TITLE = "Location";
export const LOCATION_ROUTE_NAME = "Location";

export const locationRoute: CustomRoute = {
  path: LOCATION_ROUTE,
  name: LOCATION_ROUTE_NAME,
  component: TheLocationDetails,
  meta: {
    title: LOCATION_ROUTE_TITLE,
  },
  icon: "mdi-stadium",
  props: false,
};
