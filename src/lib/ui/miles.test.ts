import { describe, expect, it } from "vitest";
import { miles } from "./miles";

describe("miles", () => {
  it("pone el punto de millar aunque el entorno no tenga ICU completo", () => {
    expect(miles(5718)).toBe("5.718");
    expect(miles(295)).toBe("295");
    expect(miles(1450)).toBe("1.450");
  });
});
