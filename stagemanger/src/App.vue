<template>
  <v-theme-provider :theme="currentTheme" with-background>
    <v-app>
      <v-main>
        <v-container class="mx-auto" max-width="550px">
          <the-app-bar
            :current-theme="currentTheme"
            @toggle-theme="toggleTheme"
          />
          <the-main />
        </v-container>
      </v-main>
    </v-app>
  </v-theme-provider>
</template>

<script setup lang="ts">
import { ref } from "vue";

import TheAppBar from "./core/components/app-bar/TheAppBar.vue";
import TheMain from "./core/components/TheMain.vue";

const currentTheme = ref("dark");

function toggleTheme() {
  currentTheme.value = currentTheme.value === "dark" ? "light" : "dark";
}
</script>

<style scoped></style>
