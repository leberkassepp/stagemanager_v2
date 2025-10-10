<template>
  <v-card class="my-4">
    <v-card-item class="pa-0">
      <v-expansion-panels class="pa-0">
        <v-expansion-panel>
          <v-expansion-panel-title>
            <v-icon size="large" class="pr-5">mdi-map-marker</v-icon>
            <p>{{ t("events.words.location") }}</p>
          </v-expansion-panel-title>
          <v-expansion-panel-text>
            <base-location-card :small-card="false" :location="location" />
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
    </v-card-item>
  </v-card>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";

import BaseLocationCard from "../baselocationcard/BaseLocationCard.vue";
import type Location from "../location-type.ts";

const { t } = useI18n();

defineProps<{
  location: Location;
}>();
</script>
<style scoped>
:deep(.v-expansion-panel-text__wrapper) {
  padding-left: 0px;
  padding-right: 0px;
}
</style>
