<template>
  <v-card class="my-4">
    <v-card-item class="pa-0">
      <v-expansion-panels class="pa-0">
        <v-expansion-panel>
          <v-expansion-panel-title>
            <v-icon size="large" class="pr-5">mdi-account-group</v-icon>
            <p>{{ t("events.words.contacts") }}</p>
          </v-expansion-panel-title>
          <v-expansion-panel-text class="custom-expansion-panel">
            <base-contact-card
              v-for="contact in contacts"
              :key="contact.id"
              :contact="contact"
            />
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
    </v-card-item>
  </v-card>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";

import BaseContactCard from "./BaseContactCard.vue";
import type Contact from "./contact-type.ts";

const { t } = useI18n();

defineProps<{
  contacts: Contact[];
}>();
</script>

<style scoped></style>
