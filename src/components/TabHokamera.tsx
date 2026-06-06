import { MapPin, Phone, Mail, FileText, Camera, ThermometerSun } from "lucide-react";

export default function TabHokamera() {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative h-full">
      {/* Left Column (8 cols) */}
      <div className="lg:col-span-8 flex flex-col space-y-6">
        
        {/* Intro */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col relative z-10 flex-1">
          <div className="flex justify-between items-start mb-6 w-full">
            <div className="pr-4">
               <h1 className="text-3xl font-light text-slate-900 mb-2">
                 <span className="font-bold text-[#008000]">Hőkamerás</span> vizsgálat
               </h1>
               <p className="text-slate-500 max-w-lg leading-relaxed italic text-sm">
                 ÉPÜLET ENERGETIKAI TANÚSÍTVÁNY (lakások zöldkártyája) kiállítása és hőtérkép készítés.
               </p>
            </div>
            <div className="bg-orange-500 text-white p-3 rounded-2xl text-center shadow-lg shadow-orange-200 shrink-0">
               <span className="block text-2xl font-bold px-2"><Camera size={28} /></span>
               <span className="text-[10px] uppercase font-bold tracking-tight">Hőtérkép</span>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-slate-800 text-sm mb-2 uppercase tracking-widest text-[#008000]">Technológia</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-2">
                Az infravörös sugárzáson alapuló hőmérsékletmérés, vagyis a távhőmérés (termográfia) azt a fizikai jelenséget használja fel, hogy az abszolút nulla K hőmérséklet felett a testek elektromágneses hullámokat bocsátanak ki.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                A hőkamera képes az infravörös tartományban ezt a sugárzást érzékelni és elektronikus úton vizuálisan érzékelhető képpé (hőkép) átalakítani.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 text-sm mb-2 uppercase tracking-widest text-[#008000]">Épület Termográfia Célja</h3>
              <p className="text-sm text-slate-600 leading-relaxed border-l-4 border-[#008000] pl-4 bg-slate-50 p-4 rounded-r-lg">
                Az épület hőhídjai és hőszigetelési "hibái", valamint légszigeteléssel és nedvességgel kapcsolatos problémák keresésére irányul. Szabadszemmel nem látható problémák feltárása (pl. fűtés hibák, rosszul záró nyílászárók).
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-800 text-sm mb-3 uppercase tracking-widest flex items-center">
                <ThermometerSun className="w-4 h-4 mr-2 text-orange-500" />
                Mérési körülmények és feltételek
              </h3>
              <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6 text-xs text-slate-700">
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></div>Teljesen napsütésmentes időszak</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></div>Száraz időjárás</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></div>Kül- és beltéri hőmérséklet különbség legalább 15°C</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></div>Szélcsend (legfeljebb gyenge szél)</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></div>Belső tér egyenletes temperálása</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (4 cols) */}
      <div className="lg:col-span-4 flex flex-col space-y-6">
        
        {/* Prices */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden flex-1">
          <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">Árlista</h3>
          <ul className="space-y-4 text-slate-600 text-[11px] leading-relaxed relative z-10 w-full mb-4">
            <li className="flex flex-col border-b border-slate-100 pb-3">
              <span className="font-bold text-slate-800 mb-1">Családi ház 150m² felett</span>
              <span className="text-slate-500">Szakmai kiértékeléssel: <strong className="text-[#008000]">29 000 Ft + Áfa</strong></span>
              <span className="text-slate-500">Helyi analízissel: <strong className="text-slate-700">20 000 Ft + Áfa</strong></span>
            </li>
            <li className="flex flex-col border-b border-slate-100 pb-3">
              <span className="font-bold text-slate-800 mb-1">Családi ház 150m² -ig</span>
              <span className="text-slate-500">Szakmai kiértékeléssel: <strong className="text-[#008000]">25 000 Ft + Áfa</strong></span>
              <span className="text-slate-500">Helyi analízissel: <strong className="text-slate-700">15 000 Ft + Áfa</strong></span>
            </li>
            <li className="flex flex-col border-b border-slate-100 pb-3">
              <span className="font-bold text-slate-800 mb-1">Társasházi lakás</span>
              <span className="text-slate-500">Szakmai kiértékeléssel: <strong className="text-[#008000]">15 000 Ft + Áfa</strong></span>
              <span className="text-slate-500">Helyi analízissel: <strong className="text-slate-700">10 000 Ft + Áfa</strong></span>
            </li>
          </ul>
          <p className="text-[10px] text-slate-400 bg-slate-50 p-2 rounded italic">
            * Kiszállási díj Zalaegerszegen és 5 km körzetében ingyenes, távolabbi településekre 50 Ft + Áfa / km.
          </p>
        </div>

      </div>
    </article>
  );
}
