import { createContext, useContext, useReducer, useEffect } from 'react';
import { loadData, saveData } from '../utils/storage';

const ExpenseContext = createContext();

const initialState = {
  transactions: [],
  filter: {
    month: new Date().getMonth(),
    year: new Date().getFullYear(),
    category: 'All',
    search: '',
    type: 'All',
  },
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return { ...state, transactions: action.payload };

    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    case 'SET_FILTER':
      return {
        ...state,
        filter: { ...state.filter, ...action.payload },
      };

    default:
      return state;
  }
}

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadData();
    if (saved && saved.length > 0) {
      dispatch({ type: 'LOAD', payload: saved });
    }
  }, []);

  // Persist to localStorage on every transaction change
  useEffect(() => {
    saveData(state.transactions);
  }, [state.transactions]);

  return (
    <ExpenseContext.Provider value={{ state, dispatch }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpense() {
  return useContext(ExpenseContext);
}

