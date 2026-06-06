import { ExternalLink } from "lucide-react";

export default function TabAktualisAjanlat() {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative h-full">
      {/* Lakossági Pályázat */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col hover:border-[#008000] transition-colors relative overflow-hidden group">
        <div className="flex justify-between items-start mb-6 z-10 relative">
          <h2 className="text-2xl font-light text-slate-900 max-w-[70%]">
            Otthoni <span className="font-bold text-[#008000]">Energiatároló</span> Program
          </h2>
        </div>
        
        <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 relative">
          {/* Using the image from the site */}
          <img src="https://admin.webgenerator.hu/uploads_customer/11111643/lakossagi_2_5millios.jpg" alt="Pályázat" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        </div>

        <div className="space-y-4 mb-6 flex-1 z-10 relative">
          <p className="text-sm text-slate-700 font-bold bg-green-50 p-3 rounded-lg border border-green-100">
            Lakossági felhasználók részére 100%-os állami támogatás érhető el inverter cserére és energiatárolók telepítésére!
          </p>
          <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
            <li className="flex items-start">
              <div className="w-1.5 h-1.5 bg-[#008000] rounded-full mt-1.5 mr-2 shrink-0"></div>
              <span>2 500 000 Ft vissza nem térítendő támogatásra lehet pályázni – AKÁR ÖNERŐ NÉLKÜL</span>
            </li>
            <li className="flex items-start">
              <div className="w-1.5 h-1.5 bg-[#008000] rounded-full mt-1.5 mr-2 shrink-0"></div>
              <span>A pályázónak állandó lakcímmel kell rendelkeznie. Érintett lakóingatlanhoz vállalkozás semmilyen formában nem kötődhet.</span>
            </li>
            <li className="flex items-start">
              <div className="w-1.5 h-1.5 bg-[#008000] rounded-full mt-1.5 mr-2 shrink-0"></div>
              <span>Pályázatok beadása 2026. február 2-től</span>
            </li>
          </ul>
        </div>

        <a 
          href="https://r3.minicrm.hu/Form-77764-0guy102ngs13qhjknaji0szz2c5im7?fbclid=IwY2xjawP7s8VleHRuA2FlbQIxMABicmlkETFBenQ5UlcyczYxM2YzNWFtc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHqCMlpHxYpOKuYJynTfY5m_PRix3C8c9CyJYF87KfPkD16bPQgryFGud-Pid_aem_eLA-jQbWPd8_u3TGL7vtJw" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-[#b3a654] text-white px-6 py-3 rounded-xl text-[11px] font-bold uppercase tracking-widest hover:bg-[#a19543] transition-colors shadow-sm flex items-center justify-center w-full mt-auto z-10 relative"
        >
          Adatbekérő űrlap
          <ExternalLink className="w-4 h-4 ml-2" />
        </a>
      </div>

      {/* Demján Sándor */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col hover:border-[#008000] transition-colors relative overflow-hidden group">
        <div className="flex justify-between items-start mb-6 z-10 relative">
          <h2 className="text-2xl font-light text-slate-900 max-w-[70%]">
            <span className="font-bold text-[#008000]">Demján Sándor</span> pályázat az Infrahőkép Kft-vel
          </h2>
        </div>
        
        <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-slate-100 flex items-center justify-center relative">
          {/* Using the image from the site */}
          <img src="https://admin.webgenerator.hu/uploads_customer/11111643/face2412.jpg" alt="Demján Sándor" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        </div>

        <div className="space-y-4 mb-6 flex-1 z-10 relative">
          <p className="text-sm text-slate-700 font-bold bg-green-50 p-3 rounded-lg border border-green-100">
            1+1 KKV Beruházás-élénkítő támogatás
          </p>
          <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
            <li className="flex items-start">
              <div className="w-1.5 h-1.5 bg-[#008000] rounded-full mt-1.5 mr-2 shrink-0"></div>
              <span>Új eszközök beszerzése</span>
            </li>
            <li className="flex items-start">
              <div className="w-1.5 h-1.5 bg-[#008000] rounded-full mt-1.5 mr-2 shrink-0"></div>
              <span>Megújuló energiaforrást hasznosító technológiák (hőszivattyú, energiatároló)</span>
            </li>
            <li className="flex items-start">
              <div className="w-1.5 h-1.5 bg-[#008000] rounded-full mt-1.5 mr-2 shrink-0"></div>
              <span>Vállalati IT eszközök és szoftverek, Kis- és haszongépjárművek beszerzése</span>
            </li>
            <li className="flex items-start font-bold mt-2 pt-2 border-t border-slate-100">
              <div className="w-1.5 h-1.5 bg-[#008000] rounded-full mt-1.5 mr-2 shrink-0"></div>
              <span>5-200 Millió Ft Támogatás. 50% támogatás</span>
            </li>
          </ul>
        </div>

        <button className="bg-slate-900 text-white px-6 py-3 rounded-xl text-[11px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-sm flex items-center justify-center w-full mt-auto z-10 relative">
          Keressen bennünket bizalommal
        </button>
      </div>

    </article>
  );
}
