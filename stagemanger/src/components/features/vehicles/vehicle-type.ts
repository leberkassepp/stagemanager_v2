import type Contact from "../contact/contact-type.ts";

export default class Vehicle {
  id!: string;
  name!: string;
  owner!: string;
  driver!: string;
  seats!: number;
  freeSeats!: number;
  passengers!: Contact[] = [];
  licensePlate!: string;
  length!: number;
  height!: number;
  width!: number;
  weight!: number;
  loadingCapacity!: number;
  route: string[];

  withId(value: string): Vehicle {
    this.id = value;
    return this;
  }

  withName(value: string): Vehicle {
    this.name = value;
    return this;
  }

  withOwner(value: string): Vehicle {
    this.owner = value;
    return this;
  }

  withDriver(value: string): Vehicle {
    this.driver = value;
    return this;
  }

  withSeats(value: number): Vehicle {
    this.seats = value;
    return this;
  }

  withPassengers(value: Contact[]): Vehicle {
    this.passengers = value;
    return this;
  }

  withLicensePlate(value: string): Vehicle {
    this.licensePlate = value;
    return this;
  }

  static createEmptyVehicle(): Vehicle {
    return new Vehicle();
  }

  getFreeSeats(): number {
    return (this.freeSeats = this.seats - this.passengers.length);
  }
}
