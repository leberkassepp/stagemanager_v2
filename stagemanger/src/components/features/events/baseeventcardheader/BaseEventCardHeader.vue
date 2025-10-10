<template>
  <v-card-title class="pa-0">
    <v-row no-gutters>
      <v-card-title>{{ event.name }}</v-card-title>
      <v-spacer></v-spacer>
      <v-chip
        class="ma-2"
        :color="statusToColor.get(props.event.status)"
        variant="flat"
      >
        {{ statusToText.get(props.event.status) }}
      </v-chip>
    </v-row>
  </v-card-title>
  <v-card-subtitle
    >Stage Time {{ theEventsStore.filterSchedule(event) }}</v-card-subtitle
  >
</template>

<script setup lang="ts">
import Event, { statusToColor, statusToText } from "../event-type.ts";
import { useTheEventsStore } from "../events-store.ts";

const props = defineProps({
  event: { type: Event, default: Event.createEmptyEvent() },
});

const theEventsStore = useTheEventsStore();
</script>

<style scoped></style>
