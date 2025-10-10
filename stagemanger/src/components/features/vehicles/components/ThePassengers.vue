<template>
  <v-list-item>
    <template #prepend>
      <v-avatar>
        <v-icon icon="mdi-account-group"></v-icon>
      </v-avatar>
    </template>
    <v-list-item-title>
      <v-row no-gutters
        ><base-contact-avatar
          v-for="passenger in store.vehicle.passengers"
          :key="passenger.id"
          :contact="passenger"
        /> </v-row
    ></v-list-item-title>
    <v-list-item-subtitle>{{
      t("vehicle.words.passengers")
    }}</v-list-item-subtitle>
    <template #append>
      <v-btn
        v-if="isUser"
        variant="plain"
        :icon="userIsPassenger ? 'mdi-account-minus' : 'mdi-account-plus'"
        @click="toggleSelfAsPassenger"
      ></v-btn>

      <v-btn
        v-else-if="isAdmin"
        variant="plain"
        icon="mdi-account-multiple-plus"
        @click="dialog = true"
      ></v-btn>
    </template>
    <base-add-and-remove-passengers v-model:dialog="dialog" />
    <v-snackbar
      v-model="eventStore.snackbar"
      color="warning"
      timeout="4000"
      location="bottom"
    >
      {{ t("vehicle.texts.alreadyInVehicle") }}
    </v-snackbar>
  </v-list-item>
</template>

<script setup lang="ts">
import BaseContactAvatar from "../../contact/BaseContactAvatar.vue";
import { useCarpoolStore } from "../../events/features/carpool/carpool-store.ts";
import { useI18n } from "vue-i18n";
import { computed, ref } from "vue";

import BaseAddAndRemovePassengers from "./BaseAddAndRemovePassengers.vue";
import { useTheEventsStore } from "../../events/events-store.ts";
import { useAuthStore } from "../../../../core/features/auth-store.ts";
import { useContactsStore } from "../../contact/contacts-store.ts";

const { t } = useI18n();

const store = useCarpoolStore();
const eventStore = useTheEventsStore();
const authStore = useAuthStore();
const contactStore = useContactsStore();

const dialog = ref<boolean>(false);

const isUser = computed(() => authStore.user?.roles.includes("user") ?? false);
const isAdmin = computed(
  () => authStore.user?.roles.includes("admin") ?? false,
);

const userIsPassenger = computed((): boolean => {
  const vehicle = eventStore.event.vehicles.find(
    (v) => v.id === store.vehicle.id,
  );
  return vehicle.passengers.some((p) => p.id === authStore.user.id);
});

function toggleSelfAsPassenger() {
  const contactId = authStore.user.id;
  if (!contactId) return;

  const index = store.vehicle.passengers.findIndex((p) => p.id === contactId);
  const vehicle = eventStore.event.vehicles.find(
    (v) => v.id === store.vehicle.id,
  );
  if (index === -1) {
    const contact = contactStore.getContactById(contactId);
    if (!eventStore.isContactAssigned(contactId)) {
      if (contact) vehicle.passengers.push(contact);
    }
  } else {
    vehicle.passengers.splice(index, 1);
  }
}
</script>

<style scoped></style>
