export default class Location {
  public id!: string;
  public name!: string;
  public street!: string;
  public number!: string;
  public zipCode!: number;
  public city!: string;
  public country!: string;
  public googleMapsUrl!: string;
  public notes!: string;
  public capacity!: number;
  public parking!: string;

  withId(value: string): Location {
    this.id = value;
    return this;
  }

  withName(value: string): Location {
    this.name = value;
    return this;
  }

  withStreet(value: string): Location {
    this.street = value;
    return this;
  }

  withNumber(value: string): Location {
    this.number = value;
    return this;
  }

  withZipCode(value: number): Location {
    this.zipCode = value;
    return this;
  }

  withCity(value: string): Location {
    this.city = value;
    return this;
  }

  withCountry(value: string): Location {
    this.country = value;
    return this;
  }

  withGoogleMapsUrl(value: string): Location {
    this.googleMapsUrl = value;
    return this;
  }

  withNotes(value: string): Location {
    this.notes = value;
    return this;
  }

  withCapacity(value: number): Location {
    this.capacity = value;
    return this;
  }

  withParking(value: string): Location {
    this.parking = value;
    return this;
  }

  static createEmptyLocation(): Location {
    return new Location();
  }
}
