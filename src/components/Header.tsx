import { Menu, X, Sun } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Bemutatkozás", id: "bemutatkozas" },
    { label: "Elérhetőségek", id: "elerhetosegek" },
    { label: "Galéria", id: "galeria" },
    { label: "Gy.I.K.", id: "gyik" },
    { label: "Hírek", id: "hirek" },
  ];

  const sidebarLinks = [
    { id: "knauf", label: "Knaufinsulation" },
    { id: "napelem", label: "Napelemes rendszer" },
    { id: "celluloz", label: "Cellulóz szigetelés" },
    { id: "hokamera", label: "Hőkamerás vizsgálat" },
    { id: "letoltheto", label: "Letölthető anyagok" },
    { id: "aktualis", label: "AKTUÁLIS AJÁNLAT" },
    { id: "palyazatok", label: "Pályázatok" },
  ];

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex-shrink-0 z-50">
      <div className="w-full h-full px-4 md:px-8">
        <div className="flex justify-between items-center h-full">
          {/* Logo Area */}
          <div className="flex items-center space-x-4">
            <div className="h-14 flex items-center justify-center">
              <img src="https://infrahokep.hu/images/microsites/logo/250x100/b8d20483.jpg" alt="Infrahőkép Logo" className="h-full object-contain" />
            </div>
            <div className="h-8 w-[1px] bg-slate-200 hidden md:block"></div>
            <div className="text-xs tracking-tight">
              <p className="font-bold text-slate-900 uppercase">INFRAHŐKÉP KFT.</p>
              <p className="text-slate-500 hidden sm:block">Energiahatékony Otthon Megoldások</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6 items-center h-full">
            <div className="flex space-x-6 h-full items-center pt-1">
              {navLinks.map((link, index) => {
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveTab(link.id)}
                    className={`text-[11px] font-bold uppercase tracking-widest transition-colors h-full flex items-center border-b-2 ${
                      isActive
                        ? "text-[#008000] border-[#008000]"
                        : "text-slate-400 hover:text-slate-900 border-transparent"
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
            
            {/* CTA Button */}
            <button
              onClick={() => setActiveTab("ajanlatkeres")}
              className="bg-[#008000] text-white px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-green-700 transition-colors shadow-lg shadow-green-200 ml-4"
            >
              Ajánlatkérés
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-4">
            <button
               onClick={() => setActiveTab("ajanlatkeres")}
               className="bg-[#008000] text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-green-700 shadow-sm"
            >
              Ajánlatkérés
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-500 hover:text-slate-900 focus:outline-none p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 absolute w-full left-0 shadow-lg top-20 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="px-4 pt-4 pb-6 space-y-6">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 px-3">Főmenü</p>
              <div className="space-y-1">
                {navLinks.map((link, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setActiveTab(link.id);
                      setIsMenuOpen(false);
                    }}
                    className={`block w-full text-left px-3 py-3 rounded-md text-xs font-bold uppercase tracking-widest transition-colors ${
                      activeTab === link.id ? 'text-[#008000] bg-green-50' : 'text-slate-700 hover:text-[#008000] hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 px-3">Szolgáltatások</p>
              <div className="space-y-1">
                {sidebarLinks.map((link, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setActiveTab(link.id);
                      setIsMenuOpen(false);
                    }}
                    className={`block w-full text-left px-3 py-3 rounded-md text-xs font-bold uppercase tracking-widest transition-colors ${
                      activeTab === link.id ? 'text-[#008000] bg-green-50' : 'text-slate-700 hover:text-[#008000] hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-3">
              <button
                onClick={() => {
                  setActiveTab("ajanlatkeres");
                  setIsMenuOpen(false);
                }}
                className="block w-full text-center px-4 py-3 border border-transparent rounded-lg shadow-lg shadow-green-200 text-xs font-bold uppercase tracking-widest text-white bg-[#008000] hover:bg-green-700"
              >
                Ajánlatkérés
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
