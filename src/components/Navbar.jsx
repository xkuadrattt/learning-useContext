import { useNotif } from "../context/NotifProvider"

const Navbar = ()=>{
    const {message} = useNotif()

    return (
    <nav className="p-4 bg-slate-800 text-white flex justify-between items-center">
      <h1 className="font-bold text-xl">Sales Tracker</h1>
      {message && (
        <div className="bg-emerald-500 px-4 py-1 rounded-full animate-pulse text-sm">
          🔔 {message}
        </div>
      )}
    </nav>
  );
}

export default Navbar