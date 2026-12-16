import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const valid = { name: "Ayesha", email: "a@example.com", subject: "Feedback", message: "A long enough message." };
describe("contactSchema", () => {
  it("accepts valid input", () => expect(contactSchema.safeParse(valid).success).toBe(true));
  it("rejects bad email", () => expect(contactSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false));
  it("rejects unknown subject", () => expect(contactSchema.safeParse({ ...valid, subject: "Spam" }).success).toBe(false));
  it("rejects short message", () => expect(contactSchema.safeParse({ ...valid, message: "short" }).success).toBe(false));
  it("rejects message over 4000 chars", () => expect(contactSchema.safeParse({ ...valid, message: "x".repeat(4001) }).success).toBe(false));
  it("rejects filled honeypot", () => expect(contactSchema.safeParse({ ...valid, website: "x" }).success).toBe(false));
});
