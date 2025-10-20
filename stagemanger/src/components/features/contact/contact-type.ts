export default class Contact {
  public id: string;
  public firstname: string;
  public lastname: string;
  public nickname: string;
  public gender: string;
  public birthdate: string;
  public idNumber: string;
  public street: string;
  public streetNumber: string;
  public city: string;
  public zipCode: string;
  public role: string;
  public telephone: string;
  public email: string;
  public company: string;
  public avatarUrl: string = "mdi-account-circle";
  public internal: boolean;

  withId(value: string): Contact {
    this.id = value;
    return this;
  }

  withFirstname(value: string): Contact {
    this.firstname = value;
    return this;
  }

  withLastname(value: string): Contact {
    this.lastname = value;
    return this;
  }

  withNickname(value: string): Contact {
    this.nickname = value;
    return this;
  }

  withGender(value: string): Contact {
    this.gender = value;
    return this;
  }

  withBirthdate(value: string): Contact {
    this.birthdate = value;
    return this;
  }

  withIdNumber(value: string): Contact {
    this.idNumber = value;
    return this;
  }

  withStreet(value: string): Contact {
    this.street = value;
    return this;
  }

  withStreetNumber(value: string): Contact {
    this.streetNumber = value;
    return this;
  }

  withCity(value: string): Contact {
    this.city = value;
    return this;
  }

  withZipCode(value: string): Contact {
    this.zipCode = value;
    return this;
  }

  withRole(value: string): Contact {
    this.role = value;
    return this;
  }

  withTelephone(value: string): Contact {
    this.telephone = value;
    return this;
  }

  withEmail(value: string): Contact {
    this.email = value;
    return this;
  }

  withCompany(value: string): Contact {
    this.company = value;
    return this;
  }

  withAvatarUrl(value: string): Contact {
    this.avatarUrl = value;
    return this;
  }

  withInternal(value: string): boolean {
    this.internal = value;
    return this;
  }

  static createEmptyContact(): Contact {
    return new Contact();
  }

  getFullname(): string {
    return `${this.firstname} ${this.lastname}`.trim();
  }

  getInitials(): string {
    const f = this.firstname?.[0]?.toUpperCase() ?? "";
    const l = this.lastname?.[0]?.toUpperCase() ?? "";
    return `${f}${l}`;
  }

  getAvatarUrl(): string {
    if (this.avatarUrl === "mdi-account-circle") {
      return this.getInitials();
    } else {
      return this.avatarUrl;
    }
  }
}
