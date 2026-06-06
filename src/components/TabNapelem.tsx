import { Sun, Battery, Zap } from "lucide-react";

export default function TabNapelem() {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative h-full">
      {/* Left Column (8 cols) */}
      <div className="lg:col-span-8 flex flex-col space-y-6">
        
        {/* Intro */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col relative z-10 flex-1">
          <div className="flex justify-between items-start mb-6 w-full">
            <div className="pr-4">
               <h1 className="text-3xl md:text-3xl font-light text-slate-900 mb-2">
                 <span className="font-bold text-[#008000]">Napelemes</span> Rendszerek
               </h1>
               <p className="text-slate-500 max-w-lg leading-relaxed italic text-sm">
                 A napelemek olyan szilárdtest eszközök, amelyek a fénysugárzás energiáját közvetlenül villamos energiává alakítják.
               </p>
            </div>
            <div className="bg-[#008000] text-white p-3 rounded-2xl text-center shadow-lg shadow-green-200 shrink-0">
               <span className="block text-2xl font-bold px-2"><Sun size={28} /></span>
               <span className="text-[10px] uppercase font-bold tracking-tight">Fenntartható</span>
            </div>
          </div>

          <div className="space-y-6 flex-1">
            <p className="text-sm text-slate-600 leading-relaxed">
              A napenergia hasznosításában hosszabb távon számottevő növekedés várható. 
              Azt az energiát, amely az összes Földön található és kitermelhető kőolajkészletekben rejlik a Nap 1,5 nap alatt sugározza a Földre. Az emberiség jelenlegi, évi energiafogyasztását a Nap egy órányi energia kibocsátása teljes egészében fedezné.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm mb-2 flex items-center">
                  <Zap className="text-[#008000] w-4 h-4 mr-2" />
                  Hálózatba visszatápláló
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Amikor üzemel a napelem, az általa termelt energiát hasznosítjuk, ha pedig épp nem üzemel, akkor az áramszolgáltatótól vételezünk. A többletet visszatápláljuk a hálózatba. Éves elszámolás (oda-vissza mérő óra).
                </p>
              </div>
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm mb-2 flex items-center">
                  <Battery className="text-[#008000] w-4 h-4 mr-2" />
                  Sziget üzemű rendszer
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Az előállított áramot egy töltésszabályozón keresztül az akkumulátorokba tápláljuk. Olyan helyeken előnyös, ahol nincs lehetőség a hálózatra való csatlakozásra (tanyák, erdészházak).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (4 cols) */}
      <div className="lg:col-span-4 flex flex-col space-y-6">
        
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden flex-shrink-0">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Napelem Típusok</h3>
          <p className="text-slate-600 mb-4 text-xs">
            Kereskedelmi forgalomban kapható szilícium (Si) alapanyagúak.
          </p>
          <ul className="space-y-4 text-slate-700 text-xs relative z-10 w-full mt-4">
            <li className="flex flex-col border-b border-slate-200 pb-3">
              <span className="font-bold text-[#008000] mb-1 text-sm">Monokristályos</span>
              <span className="text-slate-500 leading-relaxed">Legjobb hatásfok (15-17%). Közvetlen napfényt hasznosítja jobban. Élettartam ~30 év.</span>
            </li>
            <li className="flex flex-col border-b border-slate-200 pb-3">
              <span className="font-bold text-[#008000] mb-1 text-sm">Polikristályos</span>
              <span className="text-slate-500 leading-relaxed">Kisebb előállítási költség. Hatásfok 11-13%, élettartam ~25 év.</span>
            </li>
            <li className="flex flex-col">
              <span className="font-bold text-[#008000] mb-1 text-sm">Amorf vékonyrétegű</span>
              <span className="text-slate-500 leading-relaxed">Legolcsóbb, de legkisebb teljesítményű. Fényáteresztő. Hatásfok 5-8%, élettartam ~10 év. Kék spektrumú fényt hasznosítja.</span>
            </li>
          </ul>
        </div>

        {/* CTA Area */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden mt-auto">
          <div className="relative z-10">
            <h4 className="text-lg font-bold mb-2">Kérjen árajánlatot</h4>
            <p className="text-xs text-slate-400 mb-4">Szakembereink megtervezik az Önnek legmegfelelőbb rendszert.</p>
            <a href="mailto:info@infrahokep.hu" className="text-sm font-bold text-[#00FF00] underline">info@infrahokep.hu</a>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[#008000] opacity-30 rounded-full blur-2xl pointer-events-none"></div>
        </div>

      </div>
    </article>
  );
}
