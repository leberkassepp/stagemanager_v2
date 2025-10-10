import { defineStore } from "pinia";

import Location from "./location-type.ts";
import { computed, type Ref, ref } from "vue";

export interface LocationsStoreState {
  locations: Ref<Location[]>;
  location: Ref<Location>;
  countries: Ref<{ label: string; value: string }[]>;
}

export const useLocationsStore = defineStore(
  "LocationsStore",
  (): LocationsStoreState => {
    const locations = ref<Location[]>([
      Location.createEmptyLocation()
        .withId("1")
        .withCity("Eching")
        .withName("Echinger See")
        .withStreet("Garchinger Straße")
        .withZipCode(85386)
        .withGoogleMapsUrl(
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2654.536935210903!2d11.626352413775678!3d48.29252389145594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479e6df79f2527a1%3A0x66b57c86218cdafc!2sGarchinger%20Str.%2C%2085386%20Eching!5e0!3m2!1sde!2sde!4v1743025116712!5m2!1sde!2sde",
        )
        .withCapacity(2000)
        .withNotes(
          "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata",
        )
        .withCountry("Austria"),
      Location.createEmptyLocation()
        .withId("2")
        .withCity("Haching")
        .withName("Sportpark Unterhaching")
        .withStreet("Münchner Straße")
        .withZipCode(85386)
        .withGoogleMapsUrl(
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2654.536935210903!2d11.626352413775678!3d48.29252389145594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479e6df79f2527a1%3A0x66b57c86218cdafc!2sGarchinger%20Str.%2C%2085386%20Eching!5e0!3m2!1sde!2sde!4v1743025116712!5m2!1sde!2sde",
        )
        .withCountry("Germany"),
    ]);

    const location = ref<Location>(Location.createEmptyLocation());

    const countries = computed(() => {
      const unique = [...new Set(locations.value.map((loc) => loc.country))];
      return unique.map((country) => ({
        label: country,
        value: country,
      }));
    });

    return { location, locations, countries };
  },
);
