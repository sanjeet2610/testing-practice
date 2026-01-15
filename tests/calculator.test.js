import { add, sub, mul, div } from "../src/calculator";

test("addition", () => {
  expect(add(1, 1)).toBe(2);
});

test("subtraction", () => {
  expect(sub(5, 2)).toBe(3);
});

test("multiply", () => {
  expect(mul(5, 5)).toBe(25);
});

test("division", () => {
  expect(div(10, 2)).toBe(5);
});
