export default class TimeSlot {
  public startTime: Date;
  public endTime: Date;
  public label: string;

  withStartTime(value: Date): TimeSlot {
    this.startTime = value;
    return this;
  }

  withEndTime(value: Date): TimeSlot {
    this.endTime = value;
    return this;
  }

  withLabel(value: string): TimeSlot {
    this.label = value;
    return this;
  }

  static createEmptyTimeSlot(): TimeSlot {
    return new TimeSlot();
  }
}
