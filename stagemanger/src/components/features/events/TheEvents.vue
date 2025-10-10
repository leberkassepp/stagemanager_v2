<template>
  <v-card>
    <v-card-title> Events </v-card-title>
    <v-card-text>
      <the-event-searchbar
        :items="store.events"
        @update:filteredItems="updateFilteredEvents"
        :checkbox-filters="filters"
        :show-date-picker="true"
      >
      </the-event-searchbar>
    </v-card-text>
  </v-card>
  <base-event-card
    v-for="event in filteredEvents"
    :key="event.id"
    class="my-5"
    :event="event"
  />
</template>

<script lang="ts" setup>
import { onMounted, ref } from "vue";

import Location from "../locations/location-type.ts";
import Contact from "../contact/contact-type.ts";
import BaseEventCard from "./baseeventcard/BaseEventCard.vue";
import Event, { Status, statusToText } from "./event-type.ts";
import { useTheEventsStore } from "./events-store.ts";
import TimeSlot from "./features/schedule/time-slot-type.ts";
import TheEventSearchbar from "./TheEventSearchbar.vue";
import { useContactsStore } from "../contact/contacts-store.ts";
import { useCarpoolStore } from "./features/carpool/carpool-store.ts";

const store = useTheEventsStore();

const filteredEvents = ref(store.events);

function updateFilteredEvents(newFiltered: Event[]) {
  filteredEvents.value = newFiltered;
}

const filters = [
  {
    value: Status.CANCELED,
    label: statusToText.get(Status.CANCELED),
  },
  {
    value: Status.CONFIRMED,
    label: statusToText.get(Status.CONFIRMED),
  },
];

onMounted(() => {
  const newEvent = Event.createEmptyEvent()
    .withId("1")
    .withName("Brasswiesn")
    .withCategory("Konzert")
    .withDescription(
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata",
    )
    .withStatus(Status.CONFIRMED)
    .withSchedule([
      TimeSlot.createEmptyTimeSlot()
        .withLabel("Stage Time")
        .withStartTime(new Date("12.30.2025"))
        .withEndTime(new Date()),
    ])
    .withLocation(
      Location.createEmptyLocation()
        .withCity("Eching")
        .withName("Echinger See")
        .withStreet("Garchinger Straße")
        .withZipCode(85386)
        .withGoogleMapsUrl(
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2654.536935210903!2d11.626352413775678!3d48.29252389145594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479e6df79f2527a1%3A0x66b57c86218cdafc!2sGarchinger%20Str.%2C%2085386%20Eching!5e0!3m2!1sde!2sde!4v1743025116712!5m2!1sde!2sde",
        ),
    )
    .withContacts([...useContactsStore().contacts])
    .withVehicles([...useCarpoolStore().vehicles]);

  const newEvent2 = Event.createEmptyEvent()
    .withId("2")
    .withName("Woodstock")
    .withCategory("Konzert")
    .withDescription(
      "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata",
    )
    .withStatus(Status.CONFIRMED)
    .withSchedule([
      TimeSlot.createEmptyTimeSlot()
        .withLabel("Stage Time")
        .withStartTime(new Date("11.30.2025"))
        .withEndTime(new Date()),
    ])
    .withLocation(
      Location.createEmptyLocation()
        .withCity("Eching")
        .withName("Echinger See")
        .withStreet("Garchinger Straße")
        .withZipCode(85386)
        .withGoogleMapsUrl(
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2654.536935210903!2d11.626352413775678!3d48.29252389145594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479e6df79f2527a1%3A0x66b57c86218cdafc!2sGarchinger%20Str.%2C%2085386%20Eching!5e0!3m2!1sde!2sde!4v1743025116712!5m2!1sde!2sde",
        ),
    )
    .withContacts([
      Contact.createEmptyContact()
        .withFirstname("Max")
        .withLastname("Mustermann")
        .withCompany("GmbH")
        .withTelephone("015123123123")
        .withEmail("maximilian.mustermann@gmx.com")
        .withAvatarUrl("../src/assets/avatars/Max_Kronseder.png"),
      Contact.createEmptyContact()
        .withFirstname("Max")
        .withLastname("Mustermann")
        .withCompany("GmbH")
        .withTelephone("015123123123")
        .withEmail("max.mustermann@gmx.com")
        .withAvatarUrl("../src/assets/avatars/Max_Kronseder.png"),
    ]);

  store.events.push(newEvent);
  store.events.push(newEvent2);
});
</script>

<style scoped>
.fixed-element {
  position: fixed;
  top: 20px;
  left: 20px;
}
</style>
