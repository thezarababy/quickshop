import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import HomeLayout from "./layout/HomeLayout";

const App = () => {
  return (
    <div className="flex ">
      <Sidebar />
      <HomeLayout />
    </div>
  );
};

export default App;
