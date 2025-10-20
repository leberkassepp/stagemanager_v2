import { defineStore } from "pinia";

import Event from "./event-type.ts";
import {computed, ref} from "vue";
import type Contact from "../contact/contact-type.ts";
import {useCarpoolStore} from "./features/carpool/carpool-store.ts";
import {useI18n} from "vue-i18n";
import {useAuthStore} from "../../../core/features/auth-store.ts";

export interface EventsStoreState {
  events: Event[];
  event: Event;
}

export const useTheEventsStore = defineStore("TheEventStore", () => {
  const events = ref<Event[]>([]);
  const event = ref<Event>(Event.createEmptyEvent());
  const snackbar = ref<boolean>(false);
  const vehicleStore = useCarpoolStore();
  const authStore = useAuthStore();

  const { t } = useI18n();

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
    const currentVehicleId = vehicleStore.vehicle.id

    const assigned = event.value?.vehicles.some(vehicle =>
        vehicle.id !== currentVehicleId &&
        vehicle.passengers.some(p => p.id === contactId)
    ) ?? false

    if (assigned && !authStore.isAdmin) {
      snackbar.value = true
    }

    return assigned
  }

  function getContactVehicleStatus(contactId: string): string {
    const vehicle = event.value?.vehicles.find(vehicle =>
        vehicle.passengers.some(p => p.id === contactId)
    )
    console.log("funct")

    return vehicle
        ? `${t('vehicle.texts.sitsIn')} ${vehicle.name}`
        : `${t('vehicle.texts.inNoVehicle')}`
  }



  return {
    event,
    events,
    filterSchedule,
    updatePassengers,
    isContactAssigned,
    snackbar,
    getContactVehicleStatus
  };
});
