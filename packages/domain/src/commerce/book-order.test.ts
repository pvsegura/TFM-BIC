import { describe, expect, it } from "vitest";

import { isPostcodeOf, provinceOfPostcode } from "./book-order.js";

describe("a Spanish postcode", () => {
  // First two digits = the province's official number; codes from ISO 3166-2:ES.
  it.each([
    ["01001", "VI"],
    ["08001", "B"],
    ["15001", "C"],
    ["28904", "M"],
    ["33001", "O"],
    ["41001", "SE"],
    ["46001", "V"],
    ["50001", "Z"],
    ["52001", "ML"],
  ])("%s belongs to the province %s", (postcode, province) => {
    expect(provinceOfPostcode(postcode)).toBe(province);
  });

  it("is only valid when its province exists", () => {
    expect(isPostcodeOf("ES", "28904")).toBe(true);
    expect(isPostcodeOf("ES", "00100")).toBe(false);
    expect(isPostcodeOf("ES", "53001")).toBe(false);
    expect(isPostcodeOf("ES", "2890")).toBe(false);
    expect(isPostcodeOf("PL", "00-001")).toBe(true);
  });
});
