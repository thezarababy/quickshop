import axios from "axios";
import { useState, useEffect } from "react";
const HomePage = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const getProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://fakestoreapi.com/products");
      setProduct(res.data);

      setLoading(false);
    } catch (error) {
      console.error("failed to fetch", error);
      setError(false);
    }
  };
  useEffect(() => {
    getProducts();
  }, []);
  console.log(product);

  return (
    <div className="">
      <section className="pt-10 max-w-1800 ">
        <h1 className="text-5xl text-blue-950 text-center font-bold">
          Products
        </h1>
        <main className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))]  h-50 gap-30 px-10 py-20 ">
          {product.map((item) => (
            <div key={item.id} className="w-[300px]">
              <img src={item.image} alt="" className="" />
              <h1>{item.title}</h1>
              <p>{item.price}</p>
              <p>{item.category}</p>
            </div>
          ))}
        </main>
      </section>
    </div>
  );
};

export default HomePage;
