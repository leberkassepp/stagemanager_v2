<template>
  <v-card class="pb-4 mb-3">
    <v-img src="../src/assets/DSW_BandFoto.jpg" />
    <base-event-card-header :event="event" />
  </v-card>
  <base-location-expansion-panel :location="event.location" />
  <base-contacts-expansion-panel :contacts="event.contacts" />
  <the-carpool-expansion-panel :vehicles="event.vehicles" />
</template>

<script setup lang="ts">
import BaseLocationExpansionPanel from "../../locations/baselocationexpansionpanel/BaseLocationExpansionPanel.vue";
import BaseEventCardHeader from "../baseeventcardheader/BaseEventCardHeader.vue";
import { useTheEventsStore } from "../events-store.ts";
import BaseContactsExpansionPanel from "../../contact/BaseContactsExpansionPanel.vue";
import TheCarpoolExpansionPanel from "../features/carpool/TheCarpoolExpansionPanel.vue";

const theEventsStore = useTheEventsStore();

const event = theEventsStore.event;

defineProps<{ eventId: string }>();
</script>

<style scoped></style>
