<template>
  <v-card class="mx-auto" max-width="375">
    <v-img
      class="text-white"
      height="300px"
      :src="store.contact.avatarUrl"
      cover
    >
      <div class="d-flex flex-column h-100">
        <v-card-title class="d-flex ga-2 px-2">
          <v-spacer></v-spacer>
          <v-btn icon="mdi-pencil" variant="text" color="black"></v-btn>
        </v-card-title>

        <v-spacer></v-spacer>

        <v-card-title class="pb-6 text-center">
          <div class="text-h5">
            {{ store.contact.firstname }} {{ store.contact.lastname }}
          </div>
        </v-card-title>
      </div>
    </v-img>

    <v-list lines="two">
      <v-list-item>
        <template v-slot:prepend>
          <v-avatar>
            <v-icon icon="mdi-account-tie"></v-icon>
          </v-avatar>
        </template>
        <v-list-item-title>
          {{ store.contact.role }}
        </v-list-item-title>
        <v-list-item-subtitle> Rolle </v-list-item-subtitle>
      </v-list-item>
      <v-list-item>
        <template v-slot:prepend>
          <v-avatar>
            <v-icon
              icon="mdi-phone"
              @click="onClickPhone(store.contact.telephone)"
            ></v-icon>
          </v-avatar>
        </template>

        <v-list-item-title>{{ store.contact.telephone }}</v-list-item-title>
        <v-list-item-subtitle>Telefon</v-list-item-subtitle>
      </v-list-item>

      <v-divider inset></v-divider>

      <v-list-item>
        <template v-slot:prepend>
          <v-avatar>
            <v-icon
              icon="mdi-email"
              @click="onClickEmail(store.contact.email)"
            ></v-icon>
          </v-avatar>
        </template>

        <v-list-item-title>{{ store.contact.email }}</v-list-item-title>
        <v-list-item-subtitle>Mail</v-list-item-subtitle>
      </v-list-item>

      <template v-slot:prepend>
        <v-avatar></v-avatar>
      </template>

      <v-divider inset></v-divider>

      <v-list-item>
        <template v-slot:prepend>
          <v-avatar>
            <v-icon icon="mdi-map-marker"></v-icon>
          </v-avatar>
        </template>

        <v-list-item-title
          >{{ store.contact.street }}
          {{ store.contact.streetNumber }}</v-list-item-title
        >
        <v-list-item-subtitle>
          {{ store.contact.zipCode }}
          {{ store.contact.city }}</v-list-item-subtitle
        >
      </v-list-item>
    </v-list>
  </v-card>
</template>

<script setup lang="ts">
import { useContactsStore } from "./contacts-store.ts";

const store = useContactsStore();

defineProps<{
  smallCard: boolean;
}>();

// function isAvatarSet(): boolean {
//   return store.contact.avatarUrl !== "";
// }

function onClickEmail(email: string) {
  window.location.href = `mailto:${email}`;
}

function onClickPhone(phone: string) {
  window.location.href = `tel:${phone}`;
}
</script>

<style scoped></style>
