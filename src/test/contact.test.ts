import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL, INSTAGRAM_URL } from "@/data/catalog";

describe("Official contact details", () => {
  it("uses the supplied email address", () => {
    expect(CONTACT_EMAIL).toBe("turismoparands@gmail.com");
  });
  it("uses the supplied Instagram profile", () => {
    expect(INSTAGRAM_URL).toBe("https://www.instagram.com/turismoparands/");
  });
});