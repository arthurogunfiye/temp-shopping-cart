import {
  INCREMENT,
  DECREMENT,
  REMOVE_ITEM,
  CLEAR_CART,
  LOADING,
  DISPLAY_ITEMS
} from './actions';

const reducer = (state, action) => {
  if (action.type === INCREMENT) {
    const newCart = new Map(state.cart); // Create a new Map to avoid mutating the original state
    const item = newCart.get(action.payload.id);
    const updatedItem = { ...item, amount: item.amount + 1 };
    newCart.set(action.payload.id, updatedItem); // Update the item in the Map
    return { ...state, cart: newCart }; // Return a new state with the updated cart
  }
  if (action.type === DECREMENT) {
    const newCart = new Map(state.cart);
    const item = newCart.get(action.payload.id);

    if (item.amount === 1) {
      newCart.delete(action.payload.id); // If amount is 1, remove the item from the cart
      return { ...state, cart: newCart };
    }
    const updatedItem = { ...item, amount: item.amount - 1 };
    newCart.set(action.payload.id, updatedItem);
    return { ...state, cart: newCart };
  }
  if (action.type === REMOVE_ITEM) {
    const newCart = new Map(state.cart);
    newCart.delete(action.payload.id); // Remove the item by its id. delete() method is used to remove an entry from the Map.
    return { ...state, cart: newCart };
  }
  if (action.type === CLEAR_CART) {
    // Clear the cart by returning an empty Map
    return { ...state, cart: new Map() };
  }
  if (action.type === LOADING) {
    return { ...state, loading: true };
  }
  if (action.type === DISPLAY_ITEMS) {
    const newCart = new Map(action.payload.cart.map(item => [item.id, item]));
    return { ...state, loading: false, cart: newCart };
  }

  throw new Error(`No Matching "${action.type}" - action type`);
};

export default reducer;

// Notes

// In Redux and state management using reducers, it's important to avoid directly mutating the state for several reasons:

// Pure Functions: Reducers are meant to be pure functions. This means they should not cause side effects or mutate the existing state. Instead, they should return a new state object based on the action dispatched. This principle ensures that the reducer's behavior is predictable and consistent.

// State Integrity: If you directly mutate the state, it can lead to unintended consequences. Since objects in JavaScript are passed by reference, modifying the original state can affect other parts of your application that rely on that state. This can result in bugs that are hard to trace.

// Change Detection: Many libraries, including React, rely on change detection to update the UI. If the state is mutated directly, React may not recognize the change because the reference to the object remains the same. By returning a new state object, change detection can work correctly, ensuring that the UI updates as expected.

// Immutable Updates: By following immutable update patterns—where you return a new state rather than modifying the existing one—you can more easily track changes over time, enabling features like undo/redo and time travel debugging.

// In summary, always return a new state object from the reducer instead of mutating the existing state to maintain pure functions, ensure state integrity, facilitate proper change detection, and follow best practices for state management.

// This code defines a reducer function for managing the state of a shopping cart in a React application. It handles actions like incrementing and decrementing item amounts, removing items, clearing the cart, and loading/displaying items. The reducer ensures that the state is updated immutably, which is crucial for maintaining predictable state management in React applications.
