const { capitalise, reverse, calculator, caesarCipher, analyseArray } = require("./index");
test("capitilises a word", () => {
    expect(capitalise("potato")).toBe("Potato");
});
test("empty string", () => {
    expect(capitalise("")).toBe("");
})
test("capatilises first letter in sentence", () => {
    expect(capitalise("potatoes are good")).toBe("Potatoes are good");
});


test("reverses a word", () => {
    expect(reverse("potato")).toBe("otatop");
});
test("reverses a sentence", () => {
    expect(reverse("potatoes are good")).toBe("doog era seotatop");
});

test("add", () => {
    const calc = calculator();
    expect(calc.add(4,2)).toBe(6);
});
test("subtract", () => {
    const calc = calculator();
    expect(calc.subtract(4,2)).toBe(2);
});
test("multiply", () => {
    const calc = calculator();
    expect(calc.multiply(4,2)).toBe(8);
});
test("divide (not 0)", () => {
    const calc = calculator();
    expect(calc.divide(4,2)).toBe(2);
});
test("divide by 0", () => {
    const calc = calculator();
    expect(calc.divide(4,0)).toBe(null);
})

test("letter wrapping", () => {
    expect(caesarCipher("zzzZZZ", 5)).toBe("eeeEEE");
});
test("letter preservation", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});
test("punctuation", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
test("analyse array", () => {
    expect(analyseArray([1,8,3,4,2,6])).toEqual({ average: 4, min: 1, max: 8, length: 6 });
});