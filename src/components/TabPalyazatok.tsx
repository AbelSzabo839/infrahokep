import { ExternalLink, ArrowLeft } from "lucide-react";
import { useState } from "react";

export default function TabPalyazatok() {
  const [showDetails, setShowDetails] = useState(false);

  if (showDetails) {
    return (
      <article className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm relative z-10 w-full mb-8">
        <button 
          onClick={() => setShowDetails(false)} 
          className="flex items-center text-sm font-bold text-slate-500 hover:text-[#008000] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Vissza az előző oldalra!
        </button>

        <span className="text-[#008000] font-bold text-xs uppercase tracking-widest mb-2 block">Pályázatok / INFRAHŐKÉP Kft. innovációs képességének támogatása</span>
        <h1 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b border-slate-100">
           INFRAHŐKÉP Kft. innovációs képességének támogatása
        </h1>
        
        <div className="space-y-6 text-sm text-slate-700 leading-relaxed max-w-4xl">
          <div>
            <p className="font-bold mb-1">Kedvezményezett neve: <span className="font-normal">Infrahőkép Kft.</span></p>
            <p className="font-bold mb-1">Projekt azonosító száma: <span className="font-normal">GINOP_PLUSZ-2.1.3-24-2025-01147</span></p>
            <p className="font-bold mb-1">A fejlesztés tárgya: <span className="font-normal">INFRAHŐKÉP Kft. innovációs képességének támogatása</span></p>
            <p className="font-bold mb-1">A szerződött támogatás összege: <span className="font-normal">39 792 447 Ft</span></p>
            <p className="font-bold mb-1">A projekt tervezett befejezési dátuma: <span className="font-normal">2027. 03. 31.</span></p>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <h3 className="font-bold text-lg text-slate-900 mb-4">A projekt tartalmának részletes bemutatása:</h3>
            <p className="mb-4">Infrahőkép Kft. innovációs képességének támogatása két fő terület fejlesztésével valósul meg:</p>
            
            <p className="font-bold underline mb-2">1. termelési, gyártási folyamat innovációs tevékenységek</p>
            <p className="mb-4">1. A projekt keretében megvalósítandó, a vállalkozás jelenlegi tevékenységéhez kapcsolódó hatékonyabb munkavégzést eredményező, illetve új vagy jelentős mértékben javul az üzleti folyamat. MiniCRM bevezetésével, valamint a korszerű eszközpark révén valamennyi folyamatlépés fejlődni fog. Projekt keretén belül beszerzésre kerül 1 db Rothenberger hűtőközeg lefejtő, 1 db utánfutóra szerelés teleszkópos kosaras emelőgép, 1 db homlokvillás targonca.</p>
            
            <p className="font-bold underline mb-2">2. marketing innovációs tevékenység.</p>
            <p className="mb-6">A projekt marketinginnovációs szakmai tartalma az Infrahőkép Kft. marketingfejlesztésére irányul, különös tekintettel a célcsoport-specifikus kommunikáció és a digitális marketingfolyamatok megújítására. Célcsoport-specifikus növekedési stratégiát kíván a vállalat bevezetni. Ennek keretében olyan innovatív megoldások is lesznek, amelyek alapot szolgáltatnak az adatvezérelt szemléletnek. Az adatvezérelt marketing keretében részletes célcsoport-szegmentálásra és adatbázis-építésre kerül sor, elkülönítve a B2B (építőipari vállalkozások, kivitelezők) és B2C (magánszemélyek) szegmenseket, valamint piackutatás révén tárjuk fel az iparági trendeket és ügyféligényeket (B2B és B2C). A projekt révén megvalósuló fejlesztések lehetővé teszik a pontosabb célzást és hatékonyabb elérést, az adatvezéreltséget, a mérések pedig biztosítják a marketingtevékenységek folyamatos fejlesztését, optimalizálását.</p>
            
            <p className="italic bg-slate-50 p-4 border border-slate-100 rounded-xl text-slate-600">„A projekt az Európai Unió támogatásával, a magyar állam társfinanszírozásával valósult meg.”</p>
          </div>
          
          <div className="pt-6 flex gap-4">
            <a href="https://www.facebook.com/infrahokep.hu/?locale=hu_HU" target="_blank" rel="noopener noreferrer" className="bg-[#3b5998] text-white px-6 py-2.5 rounded-full text-[11px] font-bold uppercase flex items-center tracking-widest hover:bg-[#2d4373] transition-colors shadow-sm">
              <span className="mr-2 border border-white rounded-sm w-4 h-4 flex items-center justify-center font-serif leading-none pb-0.5">f</span>
              Facebook
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative h-full">
      {/* Pályázat item */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col hover:border-[#008000] transition-colors relative overflow-hidden group">
        
        <div className="flex flex-col mb-6 z-10 relative">
          <span className="text-[#008000] font-bold text-xs uppercase tracking-widest mb-2 block">Pályázatok</span>
          <h2 className="text-xl font-bold text-slate-900 leading-snug">
            INFRAHŐKÉP Kft. <br/>innovációs képességének támogatása
          </h2>
          <p className="text-slate-500 font-mono text-xs mt-2 bg-slate-50 px-2 py-1 rounded inline-block w-max">
            GINOP_PLUSZ-2.1.3-24-2025-01147
          </p>
        </div>
        
        <div className="w-full h-48 rounded-2xl overflow-hidden mb-6 bg-slate-100 flex items-center justify-center relative p-4">
          <img src="https://infrahokep.hu/thumbs/5/a/e/5ae353ac_I2ltYWdlcyNkeW5hbWljX2xpc3RzIzUjYSNlI3xkeW5hbWljX2xpc3RzfDIyNzc0NXx8MHw3MDJ8NWFlMzUzYWMuanBn_300x255.jpg" alt="Pályázat" className="max-w-full max-h-full object-contain" />
        </div>

        <button 
          onClick={() => setShowDetails(true)} 
          className="bg-[#b3a654] text-white px-6 py-3 rounded-xl text-[11px] font-bold uppercase tracking-widest hover:bg-[#a19543] transition-colors shadow-sm flex items-center justify-center w-full mt-auto z-10 relative"
        >
          Részletek
          <ExternalLink className="w-4 h-4 ml-2" />
        </button>
      </div>

    </article>
  );
}
