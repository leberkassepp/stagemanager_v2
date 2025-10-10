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
</template>

<script setup lang="ts">
import { onMounted, type PropType, ref } from "vue";
import { useI18n } from "vue-i18n";
import type Contact from "./contact-type.ts";

const { t } = useI18n();

const dropdown = ref<boolean>(false);

const searchQuery = ref<string>("");

const selected = ref([]);

const props = defineProps({
  items: { type: Array as PropType<Contact[]>, default: () => [] },
  checkboxFilters: { type: Array, default: () => [] },
  showDatePicker: { type: Boolean, default: false },
});

const emit = defineEmits<{
  (e: "update:filteredItems", filteredItems: Contact[]): void;
  (e: "update:dropdown", dropdown: boolean): void;
}>();

function filterItems(
  items: Contact[],
  textFieldFilter: string,
  checkboxFilters: string[],
): Contact[] {
  const allFilters = [textFieldFilter, ...checkboxFilters].map((f) =>
    f.toLowerCase(),
  );
  return items.filter((item: Contact) => {
    const itemString = JSON.stringify(
      item.firstname + item.lastname,
    ).toLowerCase();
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
});
</script>

<style scoped></style>
