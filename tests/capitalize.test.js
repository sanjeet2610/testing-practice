import capitalize from "../src/capitalize";

test("make first letter capital", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("already capital", () => {
  expect(capitalize("Hello")).toBe("Hello");
});

test("single letter", () => {
  expect(capitalize("a")).toBe("A");
});
