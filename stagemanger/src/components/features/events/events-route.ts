import TheEventDetails from "./theeventdetails/TheEventDetails.vue";
import TheEvents from "./TheEvents.vue";
import type { CustomRoute } from "../../../core/plugins/router/router.ts";

export const EVENTS_ROUTE = "/events";
export const EVENTS_ROUTE_TITLE = "Events";

export const eventsRoute: CustomRoute = {
  path: EVENTS_ROUTE,
  name: "events",
  component: TheEvents,
  meta: {
    title: EVENTS_ROUTE_TITLE,
  },
  icon: "mdi-party-popper",
  props: false,
};

export const EVENT_DETAILS_ROUTE = "/event/:eventId";
export const EVENT_DETAILS_ROUTE_TITLE = "Event Details";
export const EVENT_DETAILS_ROUTE_NAME = "Event Details";

export const eventDetailsRoute: CustomRoute = {
  path: EVENT_DETAILS_ROUTE,
  name: EVENT_DETAILS_ROUTE_NAME,
  component: TheEventDetails,
  meta: {
    title: EVENT_DETAILS_ROUTE_TITLE,
  },
  icon: "",
  props: true,
};
