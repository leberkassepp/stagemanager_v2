<template>
  <v-menu min-width="200px">
    <template v-slot:activator="{ props }">
      <v-btn class="ma-1" variant="tonal" icon v-bind="props">
        <v-avatar>
          <v-img
            v-if="contact.avatarUrl !== 'mdi-account-circle'"
            :src="contact.avatarUrl"
          />
          <span v-else>{{ contact.getInitials() }}</span>
        </v-avatar>
      </v-btn>
    </template>
    <v-card>
      <v-card-text>
        <div class="mx-auto text-center">
          <h3>{{ contact.getFullname() }}</h3>
          <v-divider class="my-3"></v-divider>
          <v-btn variant="text" rounded @click="goToContact">
            {{ t("common.texts.details") }}
          </v-btn>
        </div>
      </v-card-text>
    </v-card>
  </v-menu>
</template>

<script setup lang="ts">
import type Contact from "./contact-type.ts";
import { useI18n } from "vue-i18n";
import {useContactsStore} from "./contacts-store.ts";

const { t } = useI18n();

const contactsStore = useContactsStore();

const props = defineProps<{
  contact: Contact;
}>();

function goToContact(): void {
  contactsStore.goToContact(props.contact)
}

</script>

<style scoped></style>
