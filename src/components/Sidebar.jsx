import { FaHome, FaCartPlus } from "react-icons/fa";
import { IoAddCircle } from "react-icons/io5";
import { FaShopify } from "react-icons/fa6";

const Sidebar = () => {
  return (
    <div className="fixed top-0 left-0 h-screen w-[350px] bg-white shadow-lg overflow-y-auto  ">
      {/* logo */}
      <section className="flex gap-2">
        <div>
          <FaShopify color="red" size={50} />
        </div>
        <div>
          <h1 className="font-bold text-2xl">Quick Shop</h1>
          <p>E-commerce</p>
        </div>
      </section>
      <hr />
      <main>
        <div className="flex gap-2 items-center">
          <FaHome />
          <p>Home</p>
        </div>
        <div className="flex gap-2 items-center">
          <FaCartPlus />
          <p>Products</p>
        </div>
        <div className="flex gap-2 items-center">
          <IoAddCircle />
          <p>Add Product</p>
        </div>
      </main>
    </div>
  );
};

export default Sidebar;
