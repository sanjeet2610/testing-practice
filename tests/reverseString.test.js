import reverse from "../src/reverseString";

test("reverse single word", () => {
  expect(reverse("Hello")).toBe("olleH");
});
