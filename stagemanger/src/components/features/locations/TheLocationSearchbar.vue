<template>
  <v-text-field
    variant="outlined"
    :append-inner-icon="dropdown ? `mdi-menu-up` : `mdi-filter`"
    v-model="searchQuery"
    :label="t('common.texts.search')"
    @input="onInput"
    @click:append-inner="dropdown = !dropdown"
    hide-details="auto"
  />
  <v-expand-transition>
    <v-card v-show="dropdown">
      <v-card-text>
        <v-checkbox
          v-for="filter in locationsStore.countries"
          :key="filter.value"
          density="compact"
          v-model="selected"
          :value="filter.value"
          :label="filter.label"
          @input="onInput"
        ></v-checkbox>
      </v-card-text>
    </v-card>
  </v-expand-transition>
</template>

<script setup lang="ts">
import { onMounted, type PropType, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useLocationsStore } from "./locations-store.ts";
import type Location from "./location-type.ts";

const { t } = useI18n();

const locationsStore = useLocationsStore();

const dropdown = ref<boolean>(false);

const searchQuery = ref<string>("");

const selected = ref([]);

const props = defineProps({
  items: { type: Array as PropType<Location[]>, default: () => [] },
  checkboxFilters: { type: Array, default: () => [] },
  showDatePicker: { type: Boolean, default: false },
});

const emit = defineEmits<{
  (e: "update:filteredItems", filteredItems: Location[]): void;
  (e: "update:dropdown", dropdown: boolean): void;
}>();

function filterItems(
  items: Location[],
  textFieldFilter: string,
  checkboxFilters: string[],
): Location[] {
  const allFilters = [textFieldFilter, ...checkboxFilters].map((f) =>
    f.toLowerCase(),
  );
  return items.filter((item) => {
    const itemString = JSON.stringify(item).toLowerCase();
    const matchesText = allFilters.every((filter) =>
      itemString.includes(filter),
    );

    return matchesText;
  });
}

function onInput() {
  const filtered = filterItems(props.items, searchQuery.value, selected.value);
  emit("update:filteredItems", filtered);
}
onMounted(() => {
  setTimeout(onInput, 1);
  console.log(locationsStore.countries);
});
</script>

<style scoped></style>
