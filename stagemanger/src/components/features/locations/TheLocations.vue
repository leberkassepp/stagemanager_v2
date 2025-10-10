<template>
  <v-card>
    <v-card-title> Location </v-card-title>
    <v-card-text>
      <the-location-searchbar
        :items="store.locations"
        @update:filteredItems="updateFilteredLocations"
      />
    </v-card-text>
  </v-card>
  <base-location-card
    class="my-5"
    v-for="location in filteredLocations"
    :key="location.id"
    :location="location"
    :small-card="false"
  />
</template>

<script setup lang="ts">
import BaseLocationCard from "./baselocationcard/BaseLocationCard.vue";
import { useLocationsStore } from "./locations-store.ts";

import type Location from "./location-type.ts";
import { ref } from "vue";
import TheLocationSearchbar from "./TheLocationSearchbar.vue";

const store = useLocationsStore();

const filteredLocations = ref(store.locations);

function updateFilteredLocations(newFiltered: Location[]) {
  filteredLocations.value = newFiltered;
}
</script>

<style scoped></style>
