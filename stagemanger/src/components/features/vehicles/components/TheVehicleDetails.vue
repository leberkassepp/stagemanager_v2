<template>
  <v-card class="mx-auto" max-width="375">
    <v-card-title class="d-flex ga-2 px-2">
      <v-spacer></v-spacer>
      <v-btn icon="mdi-pencil" variant="text" color="black"></v-btn>
    </v-card-title>

    <v-spacer></v-spacer>

    <v-card-title class="pb-6 text-center">
      <div class="text-h5">SPRINTER</div>
    </v-card-title>

    <v-list lines="two">
      <v-list-item>
        <template v-slot:prepend>
          <v-avatar>
            <v-icon icon="mdi-car"></v-icon>
          </v-avatar>
        </template>
        <v-list-item-title>
          {{ store.vehicle.name }}
        </v-list-item-title>
        <v-list-item-subtitle>
          {{ t("vehicle.words.vehicle") }}
        </v-list-item-subtitle>
      </v-list-item>
      <v-divider inset></v-divider>
      <v-list-item>
        <template #prepend>
          <v-avatar>
            <v-icon icon="mdi-car-seat"></v-icon>
          </v-avatar>
        </template>
        <v-list-item-title>{{ store.vehicle.seats }}</v-list-item-title>
        <v-list-item-subtitle>{{
          t("vehicle.words.seat", 2)
        }}</v-list-item-subtitle>
      </v-list-item>

      <v-divider inset></v-divider>
      <v-list-item>
        <template #prepend>
          <v-avatar>
            <v-icon icon="mdi-car-seat"></v-icon>
          </v-avatar>
        </template>
        <v-list-item-title>{{ store.freeSeats }}</v-list-item-title>
        <v-list-item-subtitle>{{
          t("vehicle.words.freeSeats")
        }}</v-list-item-subtitle>
      </v-list-item>
      <v-divider inset></v-divider>

      <the-passengers />
    </v-list>
  </v-card>
</template>

<script setup lang="ts">
import { useCarpoolStore } from "../../events/features/carpool/carpool-store.ts";
import { useI18n } from "vue-i18n";
import ThePassengers from "./ThePassengers.vue";

const { t } = useI18n();
const store = useCarpoolStore();
</script>
<style scoped></style>
