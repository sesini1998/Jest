const { add, subtract } = require("../src/calculator");

describe("Calculator", () => {

    describe("add()", () => {

        test("should add two positive numbers", () => {

            // Arrange
            const a = 5;
            const b = 3;

            // Act
            const result = add(a, b);

            // Assert
            expect(result).toBe(8);

        });

        test("should add negative numbers", () => {
            expect(add(-2, -3)).toBe(-5);
        });

    });

    describe("subtract()", () => {

        test("should subtract two numbers", () => {
            expect(subtract(10, 4)).toBe(6);
        });

    });

});
