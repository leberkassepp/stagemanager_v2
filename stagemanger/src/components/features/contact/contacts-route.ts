import type { CustomRoute } from "../../../core/plugins/router/router.ts";
import TheContacts from "./TheContacts.vue";
import TheContactDetails from "./TheContactDetails.vue";

export const CONTACTS_ROUTE = "/contacts";
export const CONTACTS_ROUTE_TITLE = "Contacts";

export const contactsRoute: CustomRoute = {
  path: CONTACTS_ROUTE,
  name: "contacts",
  component: TheContacts,
  meta: {
    title: CONTACTS_ROUTE_TITLE,
  },
  icon: "mdi-account",
  props: false,
};

export const CONTACT_DETAILS_ROUTE = "/contact/:contactId";
export const CONTACT_DETAILS_ROUTE_TITLE = "Contact Details";
export const CONTACT_DETAILS_ROUTE_NAME = "Contact Details";

export const contactDetailsRoute: CustomRoute = {
  path: CONTACT_DETAILS_ROUTE,
  name: CONTACT_DETAILS_ROUTE_NAME,
  component: TheContactDetails,
  meta: {
    title: CONTACT_DETAILS_ROUTE_TITLE,
  },
  icon: "",
  props: true,
};
