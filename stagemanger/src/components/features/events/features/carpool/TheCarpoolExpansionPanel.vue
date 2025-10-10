<template>
  <v-card class="my-4">
    <v-card-item class="pa-0">
      <v-expansion-panels class="pa-0">
        <v-expansion-panel>
          <v-expansion-panel-title>
            <v-icon size="large" class="pr-5">mdi-car-multiple</v-icon>
            <p>{{ t("events.words.vehicle", 2) }}</p>
          </v-expansion-panel-title>
          <v-expansion-panel-text>
            <base-carpool-card
              v-for="vehicle in vehicles"
              :key="vehicle.id"
              :vehicle="vehicle"
            />
            <v-divider></v-divider>
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
    </v-card-item>
  </v-card>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import type Vehicle from "../../../vehicles/vehicle-type.ts";
import BaseCarpoolCard from "./BaseCarpoolCard.vue";

const { t } = useI18n();

defineProps<{
  vehicles: Vehicle[];
}>();
</script>

<style scoped></style>
