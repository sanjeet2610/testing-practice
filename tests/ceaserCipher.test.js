import cipher from "../src/ceaserCipher";

test("wraps alphabet", () => {
  expect(cipher("xyz", 3)).toBe("abc");
});

test("preserves case", () => {
  expect(cipher("HeLLo", 3)).toBe("KhOOr");
});

test("keeps punctuation", () => {
  expect(cipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
