import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function TabElerhetosegek() {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative h-full">
      {/* Left Column */}
      <div className="lg:col-span-8 flex flex-col space-y-6">
        
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm relative z-10">
          <h1 className="text-3xl font-light text-slate-900 mb-6 border-b border-slate-100 pb-4">
            <span className="font-bold text-[#008000]">Elérhetőségek</span>
          </h1>

          <div className="mb-6 rounded-2xl overflow-hidden border border-slate-200 relative aspect-[2/1] w-full hidden sm:block">
             <img src="https://admin.webgenerator.hu/uploads_customer/11111643/portal.jpg" alt="Üzletünk" className="w-full h-full object-cover" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6 text-sm text-slate-700">
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Infrahőkép Kft.</h3>
                <p className="text-slate-500 flex items-start mt-2">
                  <MapPin className="w-4 h-4 text-[#008000] mt-0.5 mr-2 shrink-0" />
                  Cím: 8900 Zalaegerszeg, Ady Endre utca 13/3 <br />(Bejárat az Eötvös utca felőli oldalon)
                </p>
                <p className="text-slate-500 flex items-center mt-3">
                  <Mail className="w-4 h-4 text-[#008000] mr-2 shrink-0" />
                  E-mail: <a href="mailto:info@infrahokep.hu" className="text-[#008000] hover:underline ml-1">info@infrahokep.hu</a>
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <h3 className="font-bold text-[#008000] text-xs uppercase tracking-widest mb-3 flex items-center">
                  <Clock className="w-4 h-4 mr-2" /> Nyitvatartás
                </h3>
                <p className="font-medium">Hétfő - Péntek: 08:00 - 16:00</p>
                <p className="text-xs text-slate-500 mt-1 italic">Bejelentkezés alapján.</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 mb-3 border-b border-slate-100 pb-2">Közvetlen elérhetőségek</h3>
              
              <div className="space-y-3">
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Napelem</span>
                  <p className="text-sm">Győrfi Endre <a href="tel:+36309460075" className="text-[#008000] font-bold md:ml-2 block md:inline">+36 30 9460 075</a></p>
                  <p className="text-sm">Győrfi Szebasztián <a href="tel:+36303009751" className="text-[#008000] font-bold md:ml-2 block md:inline">+36 30 3009 751</a></p>
                </div>
                
                <div className="flex flex-col pt-2 border-t border-slate-50">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Hőszigetelés</span>
                  <p className="text-sm">Győrfi Szebasztián <a href="tel:+36303009751" className="text-[#008000] font-bold md:ml-2 block md:inline">+36 30 3009 751</a></p>
                </div>

                <div className="flex flex-col pt-2 border-t border-slate-50">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Elektromos fűtés</span>
                  <p className="text-sm">Berecz Krisztián <a href="tel:+36303955680" className="text-[#008000] font-bold md:ml-2 block md:inline">+36 30 3955 680</a></p>
                </div>

                <div className="flex flex-col pt-2 border-t border-slate-50">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Pályázat</span>
                  <p className="text-sm">Simán Erika <a href="tel:+36707911635" className="text-[#008000] font-bold md:ml-2 block md:inline">+36 70 7911 635</a></p>
                </div>

                <div className="flex flex-col pt-2 border-t border-slate-50">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Web / Grafika</span>
                  <p className="text-sm">Gyulai László <a href="tel:+36309906757" className="text-[#008000] font-bold md:ml-2 block md:inline">+36 30 990 6757</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Right Column */}
      <div className="lg:col-span-4 flex flex-col space-y-6">
        
        {/* Contact Form */}
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden flex-shrink-0">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Kommunikációs űrlap</h3>
          <p className="text-xs text-slate-500 mb-6 font-medium italic">
            Kérjük, adatait pontosan adja meg a sikeres kapcsolatfelvétel érdekében!
          </p>

          <form className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">* Név:</label>
              <input type="text" required className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#008000]" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Cím:</label>
              <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#008000]" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">* Telefon:</label>
              <input type="tel" required className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#008000]" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">* E-mail:</label>
              <input type="email" required className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#008000]" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">Megjegyzés:</label>
              <textarea rows={4} className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm resize-none focus:outline-none focus:border-[#008000]"></textarea>
            </div>
            
            <label className="flex items-start space-x-2 cursor-pointer mt-4">
              <input type="checkbox" required className="form-checkbox h-4 w-4 text-[#008000] rounded border-slate-300 mt-0.5" />
              <span className="text-[10px] text-slate-600 leading-tight">
                Hozzájárulok az űrlap kitöltése során megadott személyes adataimnak az Adatkezelési tájékoztatóban meghatározott célból és ideig történő kezeléséhez!
              </span>
            </label>

            <div className="pt-2">
              <button type="submit" className="bg-[#b3a654] text-white px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-[#a19543] transition-colors shadow-sm w-full">
                Elküld
              </button>
            </div>
          </form>
        </div>

      </div>
    </article>
  );
}
