export const getTotals = cart => {
  let totalAmount = 0;
  let totalCost = 0;

  // cart.forEach(item => {
  //   totalCost += item.price * item.amount;
  //   totalAmount += item.amount;
  // });

  // Alternatively, if cart is a Map:
  for (let { amount, price } of cart.values()) {
    totalCost += price * amount;
    totalAmount += amount;
  }

  return { totalCost, totalAmount };
};
