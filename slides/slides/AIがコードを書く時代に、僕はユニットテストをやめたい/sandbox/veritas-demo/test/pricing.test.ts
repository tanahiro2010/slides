import { expect, test } from "vitest";
import { discountAmount } from "../src/pricing";

test("discount applies above the threshold", () => {
  expect(discountAmount(2000)).toBe(100);
});
test("no discount below", () => {
  expect(discountAmount(500)).toBe(0);
});
