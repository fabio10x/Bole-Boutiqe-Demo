function Header({ view, setView }) {
  return (
    <header className="border-b border-[#D4AF37]/30 py-6 px-6 text-center flex flex-col items-center">
      <h1 className="text-3xl tracking-widest text-[#D4AF37] uppercase font-light">
        Bole Boutique
      </h1>
      <div className="mt-6 flex space-x-8">
        <button
          onClick={() => setView('shop')}
          className={`text-xs uppercase tracking-widest pb-1 transition-all ${view === 'shop' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]' : 'text-stone-400 hover:text-stone-600'}`}
        >
          Shop View
        </button>
        <button
          onClick={() => setView('admin')}
          className={`text-xs uppercase tracking-widest pb-1 transition-all ${view === 'admin' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]' : 'text-stone-400 hover:text-stone-600'}`}
        >
          Admin Panel
        </button>
      </div>
    </header>
  );
}
export default Header;