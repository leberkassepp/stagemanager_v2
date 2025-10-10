import { defineStore } from "pinia";

import Event from "./event-type.ts";
import { ref } from "vue";
import type Contact from "../contact/contact-type.ts";

export interface EventsStoreState {
  events: Event[];
  event: Event;
}

export const useTheEventsStore = defineStore("TheEventStore", () => {
  const events = ref<Event[]>([]);
  const event = ref<Event>(Event.createEmptyEvent());
  const snackbar = ref<boolean>(false);

  function filterSchedule(event: Event) {
    const stageTime = event.schedule.filter(
      (slot) => slot.label === "Stage Time",
    );
    return stageTime[0].startTime;
  }

  function updatePassengers(vehicleId: string, newPassengers: Contact[]) {
    const vehicle = event.value.vehicles.find((v) => v.id === vehicleId);
    if (vehicle) {
      vehicle.passengers = newPassengers;
    }
  }

  function isContactAssigned(contactId: string): boolean {
    const assigned =
      event.value?.vehicles.some((vehicle) =>
        vehicle.passengers.some((p) => p.id === contactId),
      ) ?? false;

    if (assigned) {
      snackbar.value = true;
    }

    return assigned;
  }

  return {
    event,
    events,
    filterSchedule,
    updatePassengers,
    isContactAssigned,
    snackbar,
  };
});
