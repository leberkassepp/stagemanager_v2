import type Location from "../locations/location-type.ts";
import type Contact from "../contact/contact-type.ts";
import type TimeSlot from "./features/schedule/time-slot-type.ts";

import i18n from "@/core/plugins/i18n/vue-i18n";
import type Vehicle from "../vehicles/vehicle-type.ts";

const t = i18n.global.t;

export enum Status {
  CONFIRMED = "CONFIRMED",
  CANCELED = "CANCELED",
  PENDING = "PENDING",
}

export const statusToText = new Map([
  [Status.CONFIRMED, t("events.words.confirmed")],
  [Status.CANCELED, t("events.words.canceled")],
  [Status.PENDING, t("events.words.pending")],
]);

export const statusToColor = new Map([
  [Status.CONFIRMED, "success"],
  [Status.CANCELED, "error"],
  [Status.PENDING, "warning"],
]);

export const statuses = [
  statusToText.get(Status.CONFIRMED),
  statusToText.get(Status.CANCELED),
  statusToText.get(Status.PENDING),
];

export default class Event {
  public id!: string;
  public name!: string;
  public description: string;
  public schedule: TimeSlot[];
  public location: Location;
  public contacts: Contact[];
  public category: Category;
  public attendees: Contact[] = [];
  public imageUrl?: string;
  public eventMeta: EventMeta[] = [];
  public eventFiles: EventFile[] = [];
  public status: Status;
  public vehicles: Vehicle[];
  public guests: Contact [];

  withId(value: string): Event {
    this.id = value;
    return this;
  }

  withName(value: string): Event {
    this.name = value;
    return this;
  }

  withSchedule(value: TimeSlot[]): Event {
    this.schedule = value;
    return this;
  }

  withDescription(value: string): Event {
    this.description = value;
    return this;
  }

  withLocation(value: Location): Event {
    this.location = value;
    return this;
  }

  withContacts(value: Contact[]): Event {
    this.contacts = value;
    return this;
  }

  withCategory(value: Type.Category): Event {
    this.category = value;
    return this;
  }

  withAttendees(value: Contact[]): Event {
    this.attendees = value;
    return this;
  }

  withImageUrl(value: string): Event {
    this.imageUrl = value;
    return this;
  }

  withEventMeta(value: EventMeta[]): Event {
    this.eventMeta = value;
    return this;
  }

  withEventFiles(value: EventFile[]): Event {
    this.eventFiles = value;
    return this;
  }

  withStatus(value: Status): Event {
    this.status = value;
    return this;
  }

  withVehicles(value: Vehicle[]): Event {
    this.vehicles = value;
    return this;
  }

  withGuests(value: Contact[]) {
    this.guests = value;
    return this;
  }

  static createEmptyEvent(): Event {
    return new Event();
  }
}
