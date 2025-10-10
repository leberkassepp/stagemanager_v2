import { defineStore } from "pinia";
import Vehicle from "../../../vehicles/vehicle-type.ts";
import { computed, ref } from "vue";
import { useContactsStore } from "../../../contact/contacts-store.ts";

export const useCarpoolStore = defineStore("CarpoolStore", () => {
  const vehicle = ref<Vehicle>(Vehicle.createEmptyVehicle());
  const vehicles = ref<Vehicle[]>([
    Vehicle.createEmptyVehicle()
      .withId("1")
      .withName("Sprinter")
      .withOwner("Descho")
      .withSeats(8)
      .withLicensePlate("ED-SW1234")
      .withPassengers([...useContactsStore().contacts]),
    Vehicle.createEmptyVehicle()
      .withId("2")
      .withName("Tesla")
      .withOwner("Descho")
      .withSeats(4)
      .withLicensePlate("FFB-S419E"),
  ]);

  const freeSeats = computed(() => {
    return vehicle.value.seats - vehicle.value.passengers.length;
  });

  return { vehicle, vehicles, freeSeats };
});
