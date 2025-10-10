import {
  EVENTS_TRANSLATION_NAME,
  eventTranslations,
} from "../../../components/features/events/events-translations.ts";
import {
  COMMON_TRANSLATIONS_NAME,
  commonTranslations,
} from "../../common-translations.ts";
import {
  LOCATIONS_TRANSLATION_NAME,
  locationsTranslations,
} from "../../../components/features/locations/locations-translations.ts";
import {
  VEHICLE_TRANSLATION_NAME,
  vehicleTranslations,
} from "../../../components/features/vehicles/vehicles-translations.ts";

const i18nLocales = {
  deDE: {
    [COMMON_TRANSLATIONS_NAME]: commonTranslations.deDE,
    [EVENTS_TRANSLATION_NAME]: eventTranslations.deDE,
    [LOCATIONS_TRANSLATION_NAME]: locationsTranslations.deDE,
    [VEHICLE_TRANSLATION_NAME]: vehicleTranslations.deDE,
  },
  enUS: {
    [COMMON_TRANSLATIONS_NAME]: commonTranslations.enUS,
    [EVENTS_TRANSLATION_NAME]: eventTranslations.enUS,
    [LOCATIONS_TRANSLATION_NAME]: locationsTranslations.enUS,
    [VEHICLE_TRANSLATION_NAME]: vehicleTranslations.enUS,
  },
};

export default i18nLocales;
