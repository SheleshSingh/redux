const initialState = {
  products: [],
  count: [],
};

export const productReducer = (state = initialState, action) => {
  if (action.type === "ADD_TO_PRODUCT") {
    // console.log("Add To Products", action.payload);
    return {
      products: [...state.products, action.payload],
    };
  }
  if (action.type === "INCREMENT") {
    console.log("increment");
    return {
      ...state,
      count: state.count + 1,
    };
  } else {
    return state;
  }
};
