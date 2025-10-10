<template>
  <v-card variant="tonal" class="mb-2 py-2" @click="goToContact">
    <v-row no-gutters>
      <v-col>
        <v-card-text class="py-0">
          <div v-if="contact.role">
            {{ contact.role }}
          </div>

          <p class="text-h6 font-weight-black">
            {{ contact.firstname }}
            {{ contact.lastname }}
          </p>
          <p v-if="contact.company">
            {{ contact.company }}
          </p>
        </v-card-text>
      </v-col>
      <v-col align-self="center" cols="3">
        <v-avatar size="55px">
          <v-img v-if="isAvatarSet" :src="contact.avatarUrl" />
        </v-avatar>
      </v-col>
    </v-row>
  </v-card>
</template>

<script setup lang="ts">
import Contact from "./contact-type.ts";
import { useContactsStore } from "./contacts-store.ts";
import { useRouter } from "vue-router";
import { CONTACT_DETAILS_ROUTE_TITLE } from "./contacts-route.ts";

const props = defineProps<{
  contact: Contact;
}>();

const contactsStore = useContactsStore();
const router = useRouter();

function isAvatarSet(): boolean {
  return props.contact.avatarUrl !== "mdi-account-circle";
}

function goToContact(): void {
  contactsStore.contact = props.contact;
  router.push({
    name: CONTACT_DETAILS_ROUTE_TITLE,
    params: {
      contactId: props.contact.id,
    },
  });
}
</script>

<style scoped></style>
