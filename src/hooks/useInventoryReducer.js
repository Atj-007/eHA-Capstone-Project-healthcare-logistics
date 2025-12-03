import { useReducer, useCallback } from 'react';
import { adjustInventory } from '../api/mockApi';

// Reducer for inventory state with optimistic updates.
// Actions: 'SET_INVENTORY', 'OPTIMISTIC_ADJUST', 'REVERT_ADJUST', 'ERROR_ADJUST'
const inventoryReducer = (state, action) => {
  switch (action.type) {
    case 'SET_INVENTORY':
      return { ...state, inventory: action.payload, error: null };
    case 'OPTIMISTIC_ADJUST':
      return {
        ...state,
        inventory: state.inventory.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + action.payload.adjustment }
            : item
        ),
      };
    case 'REVERT_ADJUST':
      return {
        ...state,
        inventory: state.inventory.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity - action.payload.adjustment }
            : item
        ),
        error: action.payload.error,
      };
    case 'ERROR_ADJUST':
      return { ...state, error: action.payload };
    default:
      return state;
  }
};

const initialState = { inventory: [], error: null };

// Hook that provides inventory state and adjustment function with optimistic updates.
export const useInventoryReducer = () => {
  const [state, dispatch] = useReducer(inventoryReducer, initialState);

  const adjustItem = useCallback(async (id, adjustment) => {
    dispatch({ type: 'OPTIMISTIC_ADJUST', payload: { id, adjustment } });
    try {
      await adjustInventory(id, adjustment);
      // On success, no further action needed (optimistic update persists)
    } catch (error) {
      dispatch({ type: 'REVERT_ADJUST', payload: { id, adjustment, error: error.message } });
    }
  }, []);

  const setInventory = useCallback((inventory) => {
    dispatch({ type: 'SET_INVENTORY', payload: inventory });
  }, []);

  return { inventory: state.inventory, error: state.error, adjustItem, setInventory };
};