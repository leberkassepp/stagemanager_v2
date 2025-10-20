import { computed, ref } from "vue";
import User from "./user-type.ts";
import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<User>(
    User.createEmptyUser().withId("1").withRoles(["admin"]),
  );

  const isLoggedIn = computed(() => !!user.value);
  const isAdmin = computed(() => user.value?.roles.includes("admin") ?? false);

  // function login(payload: LoginResponse) {
  // 	user.value = new User(payload.id, payload.roles, payload.contactId)
  // }
  //
  // function logout() {
  // 	user.value = null
  // }

  return { user, isLoggedIn, isAdmin };
});
