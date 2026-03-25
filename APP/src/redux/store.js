import { createStore } from "redux";

const initialState = {
  bookings: []
};

function cartReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_TO_CART":
      return { 
        ...state, 
        bookings: [...state.bookings, action.payload] 
      };

    case "REMOVE_FROM_CART":
 
      return {
        ...state,
        bookings: state.bookings.filter((_, index) => index !== action.payload)
      };

    default:
      return state;
  }
}

const store = createStore(cartReducer);

export default store;
