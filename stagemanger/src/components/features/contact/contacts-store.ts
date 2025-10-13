import { defineStore } from "pinia";
import Contact from "./contact-type.ts";
import { ref } from "vue";
import {CONTACT_DETAILS_ROUTE_TITLE} from "./contacts-route.ts";
import {useRouter} from "vue-router";

export const useContactsStore = defineStore("ContactsStore", () => {

  const router = useRouter();

  const contacts = ref<Contact[]>([
    Contact.createEmptyContact()
      .withId("1")
      .withFirstname("Maximilian")
      .withLastname("Mustermann")
      .withCompany("GmbH")
      .withTelephone("015123123123")
      .withEmail("max.kronseder@gmx.com")
      .withStreet("Schleißheimer Straße")
      .withStreetNumber("255")
      .withBirthdate("25.10.1985")
      .withGender("Male")
      .withRole("Veranstalter")
      .withNickname("Max")
      .withZipCode("89003")
      .withCity("Heislberg")
      .withAvatarUrl("/src/assets/avatars/Max_Kronseder.png"),
    Contact.createEmptyContact()
      .withId("2")
      .withFirstname("Günther")
      .withLastname("Mustermann")
      .withCompany("GmbH")
      .withTelephone("015123123123")
      .withEmail("max.kronseder@gmx.com"),
    Contact.createEmptyContact()
      .withId("3")
      .withFirstname("Horst")
      .withLastname("Lichter")
      .withCompany("GmbH")
      .withTelephone("015123123123")
      .withEmail("max.kronseder@gmx.com"),
    Contact.createEmptyContact()
      .withId("4")
      .withFirstname("Jan")
      .withLastname("Mustermann")
      .withCompany("GmbH")
      .withTelephone("015123123123")
      .withEmail("max.kronseder@gmx.com"),
    Contact.createEmptyContact()
      .withId("5")
      .withFirstname("Tan")
      .withLastname("Tustermann")
      .withCompany("GmbH")
      .withTelephone("015123123123")
      .withEmail("max.kronseder@gmx.com"),
  ]);
  const contact = ref<Contact>(Contact.createEmptyContact());

  function getContactById(id: string): Contact {
    return contacts.value.find((c: Contact) => c.id === id);
  }

  function goToContact(con: Contact): void {
    contact.value = con;
    router.push({
      name: CONTACT_DETAILS_ROUTE_TITLE,
      params: {
        contactId: contact.value.id,
      },
    });
  }

  return { contacts, contact, getContactById, goToContact };
});
