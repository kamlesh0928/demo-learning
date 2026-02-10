import sum from "./sum.js";

describe("Test for sum function", () => {
  test("adds 2 + 2 to euals 4", () => {
    expect(sum(2, 2)).toBe(4);
  });

  test("adds -10 + 5 to euals -5", () => {
    expect(sum(-10, 5)).toBe(-5);
  });
});
