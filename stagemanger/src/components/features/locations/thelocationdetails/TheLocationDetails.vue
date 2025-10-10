<template>
  <v-card>
    <v-row no-gutters>
      <v-col>
        <v-card-title v-if="store.location.name" class="px-4">
          {{ store.location.name }}</v-card-title
        >
        <v-card-text class="py-0">
          {{ store.location.street }}
          {{ store.location.number }}
        </v-card-text>
        <v-card-text class="py-0">
          {{ store.location.zipCode }}
          {{ store.location.city }}
        </v-card-text>
      </v-col>
      <v-col class="pt-3" cols="2">
        <v-btn
          icon="mdi-navigation"
          elevation="10"
          flat
          @click="openGoogleMaps"
        >
        </v-btn>
      </v-col>
    </v-row>
    <v-card-text v-if="store.location.capacity">
      {{ t("locations.words.capacity") }}: {{ store.location.capacity }} pax
    </v-card-text>
    <v-card-title>
      {{ t("common.texts.notes") }}
    </v-card-title>
    <v-card-text>
      {{ store.location.notes }}
    </v-card-text>
    <v-card-item>
      <iframe
        :src="store.location.googleMapsUrl"
        width="340"
        height="250"
        style="border: 0"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </v-card-item>
    <v-card-title>
      {{ t("locations.words.photos") }}
    </v-card-title>
    <v-card-text>
      <v-row>
        <v-col>
          <v-dialog max-width="500">
            <template v-slot:activator="{ props: activatorProps }">
              <v-img
                v-bind="activatorProps"
                src="https://cdn.vuetifyjs.com/images/cards/docks.jpg"
              ></v-img>
            </template>
            <template v-slot:default="{ isActive }">
              <v-img
                @click="isActive.value = false"
                src="https://cdn.vuetifyjs.com/images/cards/docks.jpg"
              ></v-img
            ></template>
          </v-dialog>
        </v-col>
        <v-col>
          <v-img src="https://cdn.vuetifyjs.com/images/cards/hotel.jpg"></v-img>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { useLocationsStore } from "../locations-store.ts";
import { ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const store = useLocationsStore();

const isImgVisible = ref(false);

// function showImg(): void {
//   isImgVisible.value = !isImgVisible.value;
// }

function openGoogleMaps(): void {
  window.open(store.location.googleMapsUrl);
}
</script>

<style scoped></style>

Wo ist es, Waren wir schonmal dort, fotos vom letzten mal, notizen, entfernung
von Home, Wie viele leute passen in Venue
