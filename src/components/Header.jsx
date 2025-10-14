import { CiSearch } from "react-icons/ci";
const Header = () => {
  return (
    <div className=" flex  justify-between items-center fixed top-0 right-0  w-[1000px]">
      {/* nav */}

      {/* search */}
      <section className="relative">
        <input
          type="text"
          placeholder="Search for a product"
          className="border-1 py-2 pl-4 pr-45 bg-grey rounded-lg"
        />{" "}
        <CiSearch className="absolute  left-1 top-4 " />
      </section>
      {/* add product button */}
      <button className="bg-blue-700 rounded-lg text-white px-4 py-2 ">
        + Add product
      </button>
    </div>
  );
};

export default Header;
