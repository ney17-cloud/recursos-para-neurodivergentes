import { describe, expect, it } from "vitest";
import { waitlistSchema } from "@/lib/leads";
import { products } from "@/data/catalog";

describe("waitlist rules", () => {
  it("rejects signup without consent", () => {
    expect(waitlistSchema.safeParse({ email: "a@b.co", productSlug: "x", consent: false }).success).toBe(false);
  });
  it("accepts signup with consent and valid email", () => {
    expect(waitlistSchema.safeParse({ email: "a@b.co", productSlug: "x", consent: true }).success).toBe(true);
  });
  it("no product is sold yet: none is available and no price is set", () => {
    expect(products.filter((p) => p.status === "available")).toHaveLength(0);
    expect(products.every((p) => p.price === null)).toBe(true);
  });
});
