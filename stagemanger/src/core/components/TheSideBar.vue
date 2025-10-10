<template>
  <v-navigation-drawer>
    <v-list>
      <v-list-item
        v-for="item in navigationItems"
        :key="item.meta.title"
        :prepend-icon="item.icon"
        :to="item.path"
      >
        <v-list-item-title>{{ item.meta.title }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script lang="ts" setup>
import { eventsRoute } from "../../components/features/events/events-route.ts";
import { homeRoute } from "../routes/core-routes.ts";
import type { CustomRoute } from "../plugins/router/router.ts";
import { locationsRoute } from "../../components/features/locations/locations-route.ts";
import { contactsRoute } from "../../components/features/contact/contacts-route.ts";

const navigationItems: CustomRoute[] = [
  homeRoute,
  eventsRoute,
  locationsRoute,
  contactsRoute,
];
</script>

<style scoped></style>
