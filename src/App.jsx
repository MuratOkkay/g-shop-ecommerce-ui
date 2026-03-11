import "./App.css";
import Banners from "./components/Banners/Banners";
import Brands from "./components/Brands/Brands";
import Discount from "./components/Discount/Discount";
import Footer from "./components/Footer/footer";
import Header from "./components/Header/Header";
import NewProducts from "./components/Products/NewProducts";
import TrendProducts from "./components/Products/TrendProducts";
import Services from "./components/Services/Services";

function App() {
  return (
    <>
      <Header />
      <Banners />
      <Services />
      <TrendProducts />
      <Brands />
      <NewProducts />
      <Discount />
      <Footer />
    </>
  );
}

export default App;
