<template>
  <v-card>
    <v-card-title>Kontakte</v-card-title>
    <v-card-text>
      <the-contacts-searchbar
        :items="contactStore!.contacts"
        @update:filteredItems="updateFilteredContacts"
      />
      <base-contact-card
        class="my-5"
        v-for="contact in filteredContacts"
        :key="contact.id"
        :contact="contact"
      />
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import BaseContactCard from "./BaseContactCard.vue";
import { useContactsStore } from "./contacts-store.ts";
import TheContactsSearchbar from "./TheContactsSearchbar.vue";
import type Contact from "./contact-type.ts";
import { ref } from "vue";

const contactStore = useContactsStore();

const filteredContacts = ref(contactStore.contacts);

function updateFilteredContacts(newFilteredContacts: Contact[]) {
  filteredContacts.value = newFilteredContacts;
}
</script>

<style scoped></style>
