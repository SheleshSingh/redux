import React, { useEffect } from "react";
import { useSelector } from "react-redux";

const Products = () => {
  const products = useSelector((state) => state.products);
  useEffect(() => {
    console.log("re render hua kya");
  });
  return <div>Products {JSON.stringify(products)}</div>;
};

export default Products;
