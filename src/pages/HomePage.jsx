import axios from "axios";
import { useState, useEffect } from "react";
const Homepage = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const getProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://fakestoreapi.com/products");
      setProduct(res.data.products);
      setLoading(false);
    } catch (error) {
      console.error("failed to fetch", error);
      setError(false);
    }
  };
  useEffect(() => {
    getProducts(), [];
  });

  return <div></div>;
};

export default Homepage;
