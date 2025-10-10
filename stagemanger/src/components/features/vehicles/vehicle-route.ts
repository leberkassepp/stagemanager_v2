import type { CustomRoute } from "../../../core/plugins/router/router.ts";
import TheVehicleDetails from "../events/features/carpool/TheVehicleDetails.vue";

export const VEHICLE_DETAILS_ROUTE = "/vehicles/:vehicleId";
export const VEHICLE_DETAILS_ROUTE_TITLE = "Vehicle Details";
export const VEHICLE_DETAILS_ROUTE_NAME = "Vehicle Details";

export const vehicleDetailsRoute: CustomRoute = {
  path: VEHICLE_DETAILS_ROUTE,
  name: VEHICLE_DETAILS_ROUTE_NAME,
  component: TheVehicleDetails,
  meta: {
    title: VEHICLE_DETAILS_ROUTE_TITLE,
  },
  icon: "",
  props: true,
};

export const EVENT_VEHICLE_DETAILS_ROUTE =
  "/event/:eventId/vehicles/:vehicleId";
export const EVENT_VEHICLE_DETAILS_ROUTE_TITLE = "Vehicle Details";
export const EVENT_VEHICLE_DETAILS_ROUTE_NAME = "Vehicle Details";

export const eventVehicleDetailsRoute: CustomRoute = {
  path: EVENT_VEHICLE_DETAILS_ROUTE,
  name: EVENT_VEHICLE_DETAILS_ROUTE_NAME,
  component: TheVehicleDetails,
  meta: {
    title: EVENT_VEHICLE_DETAILS_ROUTE_TITLE,
  },
  icon: "",
  props: true,
};
