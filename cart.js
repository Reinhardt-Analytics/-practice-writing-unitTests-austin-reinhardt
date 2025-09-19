// cart.js
// Beginner-friendly shopping cart implementation

function addItem(cart, item, quantity) {
  if (!Array.isArray(cart)) return false;
  if (typeof item !== "string" || item.trim() === "") return false;
  if (!Number.isInteger(quantity) || quantity <= 0) return false;

  const name = item.trim();
  const existing = cart.find((row) => row.item === name);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ item: name, quantity });
  }
  return true;
}

function removeItem(cart, item) {
  if (!Array.isArray(cart)) return false;
  if (typeof item !== "string" || item.trim() === "") return false;

  const name = item.trim();
  const index = cart.findIndex((row) => row.item === name);
  if (index === -1) return false;

  cart.splice(index, 1);
  return true;
}

function getTotalItems(cart) {
  if (!Array.isArray(cart)) return 0;
  return cart.reduce((sum, row) => {
    const qty = Number.isFinite(row.quantity) ? row.quantity : 0;
    return sum + qty;
  }, 0);
}

module.exports = { addItem, removeItem, getTotalItems };
