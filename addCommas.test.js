const addCommas = require("./addCommas");

describe("#addCommas", () => {
  test("it is a function", () => {
    expect(typeof addCommas).toBe("function");
  });

  test("formats 1234 as '1,234'", () => {
    expect(addCommas(1234)).toBe("1,234");
  });

  test("formats 1000000 as '1,000,000'", () => {
    expect(addCommas(1000000)).toBe("1,000,000");
  });

  test("formats 9876543210 as '9,876,543,210'", () => {
    expect(addCommas(9876543210)).toBe("9,876,543,210");
  });

  test("formats single digit 6 as '6'", () => {
    expect(addCommas(6)).toBe("6");
  });

  test("formats negative -10 as '-10'", () => {
    expect(addCommas(-10)).toBe("-10");
  });

  test("formats negative -5678 as '-5,678'", () => {
    expect(addCommas(-5678)).toBe("-5,678");
  });

  test("handles two digit numbers without commas", () => {
    expect(addCommas(42)).toBe("42");
  });

  test("handles three digit numbers without commas", () => {
    expect(addCommas(999)).toBe("999");
  });

  test("handles zero", () => {
    expect(addCommas(0)).toBe("0");
  });

  // Bonus tests for decimal numbers
  test("BONUS: formats 12345.678 as '12,345.678'", () => {
    expect(addCommas(12345.678)).toBe("12,345.678");
  });

  test("BONUS: formats negative decimal -3141592.65 as '-3,141,592.65'", () => {
    expect(addCommas(-3141592.65)).toBe("-3,141,592.65");
  });
});
