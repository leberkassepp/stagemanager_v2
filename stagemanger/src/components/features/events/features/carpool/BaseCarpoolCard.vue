<template>
  <v-card
    :title="vehicle.name"
    :subtitle="vehicle.licensePlate"
    @click="goToVehicle"
  >
    <template v-slot:append>
      <v-chip :color="returnOccupancyColor(vehicle)"
        >{{ getOccupancy(vehicle) }}
      </v-chip>
      <v-icon>mdi-information</v-icon>
    </template>
  </v-card>
</template>

<script setup lang="ts">
import type Vehicle from "../../../vehicles/vehicle-type.ts";
import { useCarpoolStore } from "./carpool-store.ts";
import { useRouter } from "vue-router";
import { useTheEventsStore } from "../../events-store.ts";
import { EVENT_VEHICLE_DETAILS_ROUTE_NAME } from "../../../vehicles/vehicle-route.ts";

const props = defineProps<{
  vehicle: Vehicle;
}>();

const store = useCarpoolStore();
const eventStore = useTheEventsStore();

const router = useRouter();

function getOccupancy(vehicle: Vehicle): string {
  return `${vehicle.getFreeSeats()}/${vehicle.seats}`;
}

function returnOccupancyColor(vehicle: Vehicle): string {
  if (vehicle.freeSeats === 0) {
    return "error";
  } else if (vehicle.freeSeats === 1) {
    return "warning";
  } else return "success";
}

function goToVehicle(): void {
  store.vehicle = props.vehicle;
  router.push({
    name: EVENT_VEHICLE_DETAILS_ROUTE_NAME,
    params: {
      eventId: eventStore.event.id,
      vehicleId: props.vehicle.id,
    },
  });
}
</script>

<style scoped></style>
