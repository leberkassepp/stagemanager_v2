<template>
  <v-card outlined @click="goToEvent">
    <base-event-card-header :event="event" />
    <v-card-subtitle>Datum & Uhrzeit</v-card-subtitle>
    <v-card-text>{{ props.event.description }}</v-card-text>
    <v-card-actions>
      <v-spacer></v-spacer>
      <div class="pt-2 pl-2" @click.stop>
        <v-btn
          class="mr-2"
          icon="mdi-share-variant"
          elevation="10"
          flat
          @click="console.log('click')"
        >
        </v-btn>
        <v-btn
          icon="mdi-navigation"
          elevation="10"
          flat
          @click="openGoogleMaps"
        >
        </v-btn>
      </div>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

import BaseEventCardHeader from "../baseeventcardheader/BaseEventCardHeader.vue";
import Event from "../event-type.ts";
import { useTheEventsStore } from "../events-store.ts";
import { EVENT_DETAILS_ROUTE_NAME } from "../events-route.ts";

const props = defineProps({
  event: { type: Event, default: Event.createEmptyEvent() },
});

const theEventsStore = useTheEventsStore();

const router = useRouter();

function goToEvent(): void {
  theEventsStore.event = props.event;
  router.push({
    name: EVENT_DETAILS_ROUTE_NAME,
    params: {
      eventId: props.event.id,
    },
  });
}

function openGoogleMaps(): void {
  window.open(props.event.location.googleMapsUrl);
}
</script>
