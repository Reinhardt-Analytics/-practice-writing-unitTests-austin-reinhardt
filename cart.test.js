// tests/cart.test.js
const { addItem, removeItem, getTotalItems } = require("../cart");

describe("Shopping Cart", () => {
  let cart;
  beforeEach(() => {
    cart = [];
  });

  describe("addItem", () => {
    test("adds a new item", () => {
      expect(addItem(cart, "Apples", 3)).toBe(true);
      expect(cart).toEqual([{ item: "Apples", quantity: 3 }]);
    });

    test("adds to existing item", () => {
      addItem(cart, "Apples", 2);
      addItem(cart, "Apples", 1);
      expect(cart).toEqual([{ item: "Apples", quantity: 3 }]);
    });

    test("rejects invalid quantities", () => {
      expect(addItem(cart, "Apples", -1)).toBe(false);
      expect(addItem(cart, "Apples", 0)).toBe(false);
      expect(addItem(cart, "Apples", 1.5)).toBe(false);
    });

    test("rejects empty item name", () => {
      expect(addItem(cart, "   ", 2)).toBe(false);
    });
  });

  describe("removeItem", () => {
    test("removes an existing item", () => {
      addItem(cart, "Milk", 1);
      expect(removeItem(cart, "Milk")).toBe(true);
      expect(cart).toEqual([]);
    });

    test("returns false when item not found", () => {
      addItem(cart, "Milk", 1);
      expect(removeItem(cart, "Eggs")).toBe(false);
      expect(cart).toEqual([{ item: "Milk", quantity: 1 }]);
    });
  });

  describe("getTotalItems", () => {
    test("sums correctly", () => {
      addItem(cart, "A", 2);
      addItem(cart, "B", 5);
      expect(getTotalItems(cart)).toBe(7);
    });

    test("empty cart returns 0", () => {
      expect(getTotalItems(cart)).toBe(0);
    });

    test("handles large numbers", () => {
      addItem(cart, "Rice", 1000000);
      addItem(cart, "Beans", 2000000);
      expect(getTotalItems(cart)).toBe(3000000);
    });
  });
});
