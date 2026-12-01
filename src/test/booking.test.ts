import { describe, expect, it } from "vitest";
import { validateBooking, type BookingInput } from "@/lib/booking";

const valid: BookingInput = {
  fullName: "Sara Ali",
  email: "sara@example.com",
  phone: "",
  category: "Portraits",
  date: "2027-01-10",
  location: "Cairo",
  package: "Portrait Session",
  message: "",
};

describe("booking validation", () => {
  it("accepts a complete form with no phone", () => {
    expect(validateBooking(valid)).toEqual({});
  });
  it("requires the required fields", () => {
    const e = validateBooking({ ...valid, fullName: " ", category: "", date: "", location: "", package: "" });
    expect(Object.keys(e).sort()).toEqual(["category", "date", "fullName", "location", "package"]);
  });
  it("rejects an invalid email", () => {
    expect(validateBooking({ ...valid, email: "sara@" }).email).toBeDefined();
  });
});
