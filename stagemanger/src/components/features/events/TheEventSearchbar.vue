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
        <v-dialog v-model="dialogOpen" v-if="showDatePicker">
          <template #activator="{ on, attrs }">
            <v-text-field
              v-model="formattedDate"
              label="Ab Datum"
              append-inner-icon="mdi-calendar"
              readonly
              v-bind="attrs"
              v-on="on || {}"
              @click="dialogOpen = true"
            ></v-text-field>
          </template>
          <v-card>
            <v-card-item>
              <v-date-picker
                v-model="date"
                @update:model-value="dialogOpen = false"
                @update:modelValue="onInput"
                first-day-of-week="1"
              >
              </v-date-picker>
            </v-card-item>
          </v-card>
        </v-dialog>
        <v-checkbox
          v-for="filter in checkboxFilters"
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
import { computed, onMounted, type PropType, ref } from "vue";
import { useI18n } from "vue-i18n";
import type TimeSlot from "./features/schedule/time-slot-type.ts";
import { dateToGermanFormat } from "../../../core/features/date-formatter/date-formatter.ts";
import { Status } from "./event-type.ts";

const { t } = useI18n();

const dropdown = ref<boolean>(false);

const searchQuery = ref<string>("");

const selected = ref([Status.CONFIRMED]);

const date = ref<Date>(new Date(Date.now()));

const dialogOpen = ref(false);

const formattedDate = computed({
  get() {
    return date.value ? formatDate(date.value) : "";
  },
  set(val: string) {},
});

function formatDate(date: Date): string {
  return dateToGermanFormat(date);
}

const props = defineProps({
  items: { type: Array as PropType<Event[]>, default: () => [] },
  checkboxFilters: { type: Array, default: () => [] },
  showDatePicker: { type: Boolean, default: false },
});

const emit = defineEmits<{
  (e: "update:filteredItems", filteredItems: any[]): void;
  (e: "update:dropdown", dropdown: boolean): void;
}>();

function filterItems(
  items: Event[],
  textFieldFilter: string,
  checkboxFilters: string[],
  filterDate?: Date,
): Event[] {
  const allFilters = [textFieldFilter, ...checkboxFilters].map((f) =>
    f.toLowerCase(),
  );
  return items.filter((item) => {
    const itemString = JSON.stringify(item).toLowerCase();
    const matchesText = allFilters.every((filter) =>
      itemString.includes(filter),
    );
    let matchesDate;

    let eventDate = item.schedule.find(
      (e: TimeSlot) => e.label === "Stage Time",
    );
    matchesDate = eventDate.startTime > filterDate.value;

    return matchesText && matchesDate;
  });
}

function onInput() {
  const filtered = filterItems(
    props.items,
    searchQuery.value,
    selected.value,
    date,
  );
  emit("update:filteredItems", filtered);
}
onMounted(() => {
  setTimeout(onInput, 1);
});
</script>

<style scoped></style>
