export const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "REMOVE":
      return state.filter((_, i) => i !== action.index);
    default:
      return state;
  }
};
