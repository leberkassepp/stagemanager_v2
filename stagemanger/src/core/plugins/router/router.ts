import { createRouter, createWebHistory } from "vue-router";

import {
  eventDetailsRoute,
  eventsRoute,
} from "../../../components/features/events/events-route.ts";
import {
  locationRoute,
  locationsRoute,
} from "../../../components/features/locations/locations-route.ts";
import { homeRoute } from "../../routes/core-routes.ts";
import type { Component } from "vue";
import {
  contactDetailsRoute,
  contactsRoute,
} from "../../../components/features/contact/contacts-route.ts";
import {
  eventVehicleDetailsRoute,
  vehicleDetailsRoute,
} from "../../../components/features/vehicles/vehicle-route.ts";

export interface CustomRoute {
  path: string;
  name: string;
  component: Component;
  meta: {
    title: string;
  };
  icon: string;
  props: boolean;
}

const routes = [
  homeRoute,
  eventsRoute,
  eventDetailsRoute,
  locationsRoute,
  locationRoute,
  contactsRoute,
  contactDetailsRoute,
  vehicleDetailsRoute,
  eventVehicleDetailsRoute,
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
