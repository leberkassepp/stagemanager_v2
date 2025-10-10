<template>
  <v-card outlined @click="goToLocation">
    <v-row no-gutters>
      <v-col>
        <v-card-title v-if="location.name" class="px-4">
          {{ location.name }}</v-card-title
        >
        <v-card-text v-if="!smallCard" class="py-0">
          {{ location.street }}
          {{ location.number }}
        </v-card-text>
        <v-card-text class="py-0">
          {{ location.zipCode }}
          {{ location.city }}
        </v-card-text>
        <v-card-item></v-card-item>
      </v-col>
      <v-col align-self="center" cols="2">
        <v-btn
          icon="mdi-navigation"
          elevation="10"
          flat
          @click="openGoogleMaps(location.googleMapsUrl)"
        >
        </v-btn>
      </v-col>
    </v-row>
  </v-card>
</template>

<script setup lang="ts">
import Location from "../location-type.ts";
import { useRouter } from "vue-router";
import { useLocationsStore } from "../locations-store.ts";

const props = defineProps<{
  location: Location;
  smallCard: boolean;
}>();

const router = useRouter();
const locationsStore = useLocationsStore();

function goToLocation(): void {
  locationsStore.location = props.location;
  router.push(`/location/${props.location.id}`);
}

function openGoogleMaps(location: string): void {
  window.open(location);
}
</script>

<style scoped></style>
