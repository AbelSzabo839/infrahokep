import { MapPin, Phone, Mail, Clock } from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: "knauf", label: "Knaufinsulation" },
    { id: "napelem", label: "Napelemes rendszer" },
    { id: "celluloz", label: "Cellulóz szigetelés" },
    { id: "hokamera", label: "Hőkamerás vizsgálat" },
    { id: "ajanlatkeres", label: "Ajánlatkérés" },
    { id: "letoltheto", label: "Letölthető anyagok" },
    { id: "aktualis", label: "AKTUÁLIS AJÁNLAT" },
    { id: "palyazatok", label: "Pályázatok" },
  ];

  return (
    <div className="p-6 flex flex-col space-y-2 h-full">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 px-2">Termékeink & Szolgáltatások</p>
      
      <nav className="flex flex-col space-y-1">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                isActive
                  ? "bg-white border border-slate-200 shadow-sm text-[#008000]"
                  : "border border-transparent hover:bg-white hover:border-slate-200 text-slate-600"
              }`}
            >
              {isActive && <div className="w-2 h-2 bg-[#008000] rounded-full mr-3 shrink-0"></div>}
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 pb-4">
        <div className="p-4 bg-green-50 rounded-2xl border border-green-100 flex flex-col space-y-4">
          <div>
            <p className="text-[10px] font-bold text-green-700 uppercase mb-2">Telephely</p>
            <p className="text-xs leading-relaxed text-green-900">
              8900 Zalaegerszeg<br/>
              Ady Endre utca 13/3<br/>
              <span className="text-[10px] opacity-80">(Bejárat az Eötvös utca felöl)</span>
            </p>
          </div>
          
          <div className="pt-2 border-t border-green-200/50">
            <p className="text-[10px] font-bold text-green-700 uppercase mb-2">Kapcsolatok</p>
            <ul className="space-y-2">
              <li className="text-[11px] flex flex-col">
                <span className="text-green-800">Napelem / Endre</span>
                <a href="tel:+36309460075" className="font-bold text-green-900">+36 30 9460 075</a>
              </li>
              <li className="text-[11px] flex flex-col">
                <span className="text-green-800">Szigetelés / Szebasztián</span>
                <a href="tel:+36303009751" className="font-bold text-green-900">+36 30 3009 751</a>
              </li>
              <li className="text-[11px] flex flex-col">
                <span className="text-green-800">Fűtés / Krisztián</span>
                <a href="tel:+36303955680" className="font-bold text-green-900">+36 30 3955 680</a>
              </li>
              <li className="text-[11px] flex flex-col">
                <span className="text-green-800">Pályázat / Erika</span>
                <a href="tel:+36707911635" className="font-bold text-green-900">+36 70 7911 635</a>
              </li>
              <li className="text-[11px] flex flex-col pt-2">
                <a href="mailto:info@infrahokep.hu" className="font-bold text-[#008000] underline">info@infrahokep.hu</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
