import Navbar from "./components/Navbar";
import { ProductCard } from "./components/ProductCard";
import { NotifProvider } from "./context/NotifProvider";

export default function App() {
  return (
    <NotifProvider> 
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-md mx-auto mt-10">
          <h2 className="px-4 text-slate-400 font-semibold uppercase text-xs">Daftar Produk</h2>
          <ProductCard />
          <ProductCard />
        </div>
      </div>
    </NotifProvider>
  );
}