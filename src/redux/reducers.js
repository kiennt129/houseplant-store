const initialState = {
  cart: [],
  totalItems: 0,
  totalPrice: 0,
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_TO_CART':
      if (state.cart.find(p => p.id === action.payload.id)) return state;
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
        totalItems: state.totalItems + 1,
        totalPrice: state.totalPrice + action.payload.price,
      };
    case 'INCREASE':
      return {
        ...state,
        cart: state.cart.map(p =>
          p.id === action.payload ? { ...p, quantity: p.quantity + 1 } : p
        ),
        totalItems: state.totalItems + 1,
        totalPrice: state.totalPrice + state.cart.find(p => p.id === action.payload).price,
      };
    case 'DECREASE':
      const target = state.cart.find(p => p.id === action.payload);
      if (target.quantity === 1)
        return {
          ...state,
          cart: state.cart.filter(p => p.id !== action.payload),
          totalItems: state.totalItems - 1,
          totalPrice: state.totalPrice - target.price,
        };
      return {
        ...state,
        cart: state.cart.map(p =>
          p.id === action.payload ? { ...p, quantity: p.quantity - 1 } : p
        ),
        totalItems: state.totalItems - 1,
        totalPrice: state.totalPrice - target.price,
      };
    case 'DELETE':
      const removed = state.cart.find(p => p.id === action.payload);
      return {
        ...state,
        cart: state.cart.filter(p => p.id !== action.payload),
        totalItems: state.totalItems - removed.quantity,
        totalPrice: state.totalPrice - removed.quantity * removed.price,
      };
    default:
      return state;
  }
}
export default reducer;
