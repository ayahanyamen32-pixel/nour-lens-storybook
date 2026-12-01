import { z } from "zod";

export const CATEGORIES = ["Portraits", "Events", "Graduations"] as const;
export const PACKAGES = ["Portrait Session", "Event Coverage", "Graduation Session", "Not sure yet"] as const;

export const bookingSchema = z.object({
  fullName: z.string().trim().min(1, "Please enter your full name.").max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(255, "Email must be under 255 characters.")
    .email("Please enter a valid email address, e.g. name@example.com."),
  phone: z
    .string()
    .trim()
    .max(20, "Phone number must be under 20 characters.")
    .refine((v) => v === "" || /^[+\d][\d\s()-]{6,}$/.test(v), "Please enter a valid phone number."),
  category: z.string().refine((v) => (CATEGORIES as readonly string[]).includes(v), "Please choose a photography category."),
  date: z.string().min(1, "Please choose a preferred date."),
  location: z.string().trim().min(1, "Please enter a location.").max(150, "Location must be under 150 characters."),
  package: z.string().refine((v) => (PACKAGES as readonly string[]).includes(v), "Please select a package."),
  message: z.string().trim().max(1000, "Message must be under 1000 characters."),
});

export type BookingInput = z.input<typeof bookingSchema>;
export type BookingErrors = Partial<Record<keyof BookingInput, string>>;

export function validateBooking(input: BookingInput): BookingErrors {
  const result = bookingSchema.safeParse(input);
  if (result.success) return {};
  const errors: BookingErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof BookingInput | undefined;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}
