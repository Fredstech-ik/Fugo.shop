import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Deals from "./components/Deals";
import About from "./components/About";
import Products from "./components/Products";
import Clients from "./components/Client";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24">
        <Header />
        <Deals />
        <About />
        <Products />
        <Clients />
        <Footer />
      </main>
    </div>
  );
}
