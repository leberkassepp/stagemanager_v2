<template>
    <v-app-bar
        color="#fef51e"
        density="comfortable"
    >
        <v-app-bar-nav-icon @click="drawer = !drawer" />
        <v-spacer />
        <v-img
            src="src/assets/DSW_Header.png"
            width="180"
            max-width="180"
        ></v-img>
        <v-spacer />
        <v-menu>
            <template #activator="{ props }">
                <v-btn
                    icon="mdi-dots-vertical"
                    v-bind="props"
                >
                </v-btn>
            </template>

            <v-list>
                <v-list-item>
                    <v-btn
                        icon
                        @click="onToggleTheme"
                    >
                        <v-icon>
                            {{
                                currentTheme === "dark"
                                    ? "mdi-white-balance-sunny"
                                    : "mdi-moon-waning-crescent"
                            }}
                        </v-icon>
                    </v-btn>
                </v-list-item>
                <v-list-item @click="handleProfile">{{
                    t("common.texts.profile")
                }}</v-list-item>
                <v-list-item @click="handleSettings">{{
                    t("common.texts.settings")
                }}</v-list-item>
                <v-list-item @click="handleLogout">{{
                    t("common.texts.logout")
                }}</v-list-item>
            </v-list>
        </v-menu>
    </v-app-bar>
    <the-side-bar v-model="drawer"> </the-side-bar>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";

import TheSideBar from "../TheSideBar.vue";

const { t } = useI18n();

const drawer = ref(false);

defineProps({
    currentTheme: {
        type: String,
        required: true,
    },
});

const emit = defineEmits(["toggle-theme"]);

function onToggleTheme() {
    emit("toggle-theme");
}

// Aktionen für das Drei-Punkte-Menü
const handleProfile = () => alert("Profil geöffnet");
const handleSettings = () => alert("Einstellungen geöffnet");
const handleLogout = () => alert("Logout ausgeführt");
</script>

<style scoped></style>
