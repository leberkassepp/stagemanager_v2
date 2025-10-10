export default class User {
  id: string;
  firstname: string;
  lastname: string;
  roles: string[];

  withId(id: string): User {
    this.id = id;
    return this;
  }

  withFirstname(firstname: string): User {
    this.firstname = firstname;
    return this;
  }

  withLastname(lastname: string): User {
    this.lastname = lastname;
    return this;
  }

  withRoles(roles: string[]): User {
    this.roles = roles;
    return this;
  }

  static createEmptyUser(): User {
    return new User();
  }
}
