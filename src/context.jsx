import { createContext, useContext, useReducer, useEffect } from 'react';
import reducer from './reducer';
import {
  INCREMENT,
  DECREMENT,
  REMOVE_ITEM,
  CLEAR_CART,
  LOADING,
  DISPLAY_ITEMS
} from './actions';
import { getTotals } from './utils';

const url = 'https://www.course-api.com/react-useReducer-cart-project';

const AppContext = createContext();

const initialState = {
  loading: false,
  cart: new Map()
};

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { totalCost, totalAmount } = getTotals(state.cart);

  const clearCart = () => {
    dispatch({ type: CLEAR_CART });
  };

  const removeItem = id => {
    dispatch({ type: REMOVE_ITEM, payload: { id } });
  };

  const increment = id => {
    dispatch({ type: INCREMENT, payload: { id } });
  };

  const decrement = id => {
    dispatch({ type: DECREMENT, payload: { id } });
  };

  // Fetch items from API
  const fetchItems = async () => {
    dispatch({ type: LOADING });
    try {
      const response = await fetch(url);
      const cart = await response.json();
      dispatch({ type: DISPLAY_ITEMS, payload: { cart } });
    } catch (error) {
      console.error('Error fetching items:', error);
      throw new Error('Failed to fetch items');
      dispatch({ type: LOADING });
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <AppContext.Provider
      value={{
        ...state,
        clearCart,
        removeItem,
        increment,
        decrement,
        totalCost,
        totalAmount
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = () => useContext(AppContext);

export default AppProvider;
