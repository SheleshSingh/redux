import React from "react";
import { useDispatch } from "react-redux";
import { addToProduct, increment } from "./redux/action/addToProduct";
import Products from "./Products";

const App = () => {
  const dispatch = useDispatch();

  const handleAddToProduct = () => {
    dispatch(
      addToProduct({
        id: 1,
        name: "Mobile",
      })
    );
  };
  const handleIncrement = () => {
    dispatch(increment());
  };
  return (
    <div>
      <h1 className="text-5xl">App</h1>
      <button onClick={handleAddToProduct}>Click me</button> <br />
      <button onClick={handleIncrement}>Click me Count</button>
      <Products />
    </div>
  );
};

export default App;
