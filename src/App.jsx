import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import AdminPortal from "./pages/AdminPortal";
import { useCoffeeData } from "./hooks/useCoffeeData";
import "./App.css";

export default function App() {
  const {
    coffees,
    storeInfo,
    loading,
    error,
    addCoffee,
    updateCoffee,
    deleteCoffee,
  } = useCoffeeData();

  if (loading) return<p className="status-msg">Loading coffee R us...</p>;
  if (error) return <p className="status-msg">Error: {error}</p>;

  return (
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home storeInfo={storeInfo} />} />
      <Route path="/shop" element={<Shop coffees={coffees} />} />
      <Route
      path="/admin"
      element={
        <AdminPortal
        coffees={coffees}
        onAddCoffee={addCoffee}
        onUpdateCoffee={updateCoffee}
        onDeleteCoffee={deleteCoffee}
        />
      }
      />
    </Routes>
    </BrowserRouter>
  )
}