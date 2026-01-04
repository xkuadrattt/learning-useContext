import { useNotif } from "../context/NotifProvider"
export function ProductCard() {

  const { kirimNotif } = useNotif(); // Ambil fungsi pengubah data

  return (
    <div className="p-6 border rounded-xl shadow-sm bg-white m-4">
      <h2 className="text-lg font-bold">Produk Premium v2</h2>
      <p className="text-slate-500 mb-4">Harga: Rp 2.500.000</p>
      <button 
        onClick={() => kirimNotif("Closing Baru: Rp 2.500.000! 🚀")}
        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
      >
        Konfirmasi Closing
      </button>
    </div>
  );
}