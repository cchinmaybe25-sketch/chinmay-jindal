import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const valid = { name: "Asha", email: "asha@example.com", subject: "Hello", message: "Hi there" };

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("rejects an empty message", () => {
    expect(contactSchema.safeParse({ ...valid, message: "   " }).success).toBe(false);
  });
});
