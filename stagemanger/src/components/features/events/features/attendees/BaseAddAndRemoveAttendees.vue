<template>
  <v-dialog class="mb-16" v-model="dialog" max-width="500px" persistent>
    <v-card>
      <v-card-title> {{ t("events.texts.editAttendees") }}</v-card-title>
      <v-card-text>
        <v-autocomplete
          variant="solo-filled"
          v-model="attendees"
          chips
          multiple
          :item-title="(item) => item.getFullname()"
          :item-value="(item) => item"
          :items="contactStore.contacts"
          closable-chips
        >
          <template v-slot:chip="{ props, item }">
            <v-chip v-bind="props">
              <template #prepend>
                <div class="pr-2">
                  <v-avatar color="grey-lighten-1">
                    <v-img
                      v-if="item.raw.avatarUrl !== 'mdi-account-circle'"
                      :src="item.raw.avatarUrl"
                    />
                    <span v-else>{{ item.raw.getInitials() }}</span>
                  </v-avatar>
                </div>
              </template>

              <template #label>{{ item.raw.getFullname() }} </template>
            </v-chip>
          </template>

          <template v-slot:item="{ props, item }">
            <v-list>
            <v-list-item
              v-bind="props"
              :title="item.raw.getFullname()"
              :disabled="(!passengers.some((el) => el.id === item.raw.id) && passengers.length === vehicleStore.vehicle.seats) || disabledMap[item.raw.id]"
              :subtitle="eventStore.getContactVehicleStatus(item.raw.id)"
              :active="passengers.some((el) => el.id === item.raw.id)"
              active-class="text-green"
              @click="eventStore.getContactVehicleStatus(item.raw.id)"
            >
              <template #prepend>
                <div class="pr-2">
                  <v-avatar color="grey-lighten-1">
                    <v-img
                      v-if="item.raw.avatarUrl !== 'mdi-account-circle'"
                      :src="item.raw.avatarUrl"
                    />
                    <span v-else>{{ item.raw.getInitials() }}</span>
                  </v-avatar>
                </div>
              </template>
            </v-list-item>
            </v-list>
          </template>
        </v-autocomplete>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn text @click="cancelDialog()">{{
          t("common.texts.cancel")
        }}</v-btn>
        <v-btn
          color="primary"
          :disabled="!isModified"
          @click="savePassengers"
          >{{ t("common.texts.save") }}</v-btn
        >
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import type Contact from "../../../contact/contact-type.ts";
import { useI18n } from "vue-i18n";
import { useCarpoolStore } from "../carpool/carpool-store.ts";
import { useContactsStore } from "../../../contact/contacts-store.ts";
import { useTheEventsStore } from "../../events-store.ts";

const { t } = useI18n();

const contactStore = useContactsStore();
const store = useTheEventsStore();
const vehicleStore = useCarpoolStore();

const dialog = defineModel("dialog", { type: Boolean });

const attendees = ref<Contact[]>([...store.event.attendees]);

function savePassengers(): void {
  eventStore.updatePassengers(store.vehicle.id, passengers.value);
  dialog.value = false;
}

function cancelDialog(): void {
  passengers.value = [...store.vehicle.passengers];
  dialog.value = false;
}

const disabledMap = computed(() => {
  const map: Record<string, boolean> = {}
  for (const contact of contactStore.contacts) {
    map[contact.id] = eventStore.isContactAssigned(contact.id)
  }
  return map
})

const isModified = computed(() => {
  return (
    JSON.stringify(passengers.value) !==
    JSON.stringify(store.vehicle.passengers)
  );
});
</script>

<style scoped></style>
