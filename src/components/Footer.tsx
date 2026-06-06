interface Props {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: Props) {
  return (
    <footer className="h-12 bg-white border-t border-slate-200 px-4 md:px-8 flex items-center justify-between flex-shrink-0 z-50">
      <div className="flex space-x-4 md:space-x-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest shrink-0">
        <span>© 2026 Infrahőkép Kft.</span>
        <button onClick={() => setActiveTab("adatkezeles")} className="hidden sm:inline hover:text-slate-900 border-none bg-transparent cursor-pointer uppercase font-bold tracking-widest p-0">Adatkezelési tájékoztató</button>
        <button onClick={() => setActiveTab("impresszum")} className="hidden sm:inline hover:text-slate-900 border-none bg-transparent cursor-pointer uppercase font-bold tracking-widest p-0">Impresszum</button>
      </div>
      <div className="flex items-center text-[10px] font-bold">
        <span className="text-slate-400 mr-2 uppercase hidden sm:inline">Közösségi média:</span>
        <div className="flex space-x-3">
          <a href="https://www.facebook.com/infrahokep.hu/?locale=hu_HU" target="_blank" rel="noopener noreferrer" className="text-[#008000] hover:underline flex items-center gap-1">Facebook</a>
        </div>
        <div className="hidden lg:flex items-center ml-6 border-l border-slate-200 pl-6 text-slate-400 font-medium lowercase">
           az oldal designere: 
           <span className="font-bold text-slate-500 ml-1">Ábel Szabó</span>
           <span className="ml-2 text-[#008000] font-bold">+36705387412</span>
        </div>
      </div>
    </footer>
  );
}
