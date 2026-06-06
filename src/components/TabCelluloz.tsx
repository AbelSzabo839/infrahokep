import { Home, Flame, Sprout, Wind } from "lucide-react";

export default function TabCelluloz() {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative h-full">
      {/* Left Column (8 cols) */}
      <div className="lg:col-span-8 flex flex-col space-y-6">
        
        {/* Intro */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col relative z-10">
          <div className="flex justify-between items-start mb-6 w-full">
            <div className="pr-4">
               <h1 className="text-3xl font-light text-slate-900 mb-2">
                 <span className="font-bold text-[#008000]">Cellulóz</span> szigetelés
               </h1>
               <p className="text-slate-500 max-w-lg leading-relaxed italic text-sm">
                 Környezetbarát módon, megmaradt napilapok újra hasznosításával előállított, fújható papíralapú hőszigetelés.
               </p>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <p className="text-sm text-slate-600 leading-relaxed">
              A 70-es években Észak-Amerikában kezdték el alkalmazni. Európában több mint 20 éve, Magyarországon pedig néhány éve terjedt el ez a tökéletes szigetelési módszer. Alkalmazásával tetősíkok, padlásterek, könnyűszerkezetes épületek hőhídmentes szigetelése érhető el. Egyaránt használható új épületben, felújítás során, alacsony energiájú, vagy passzívháznál.
            </p>
            <p className="text-sm font-semibold text-slate-700 bg-slate-50 p-3 inline-block rounded-lg border border-slate-200">
              Hővezetési tényező (lambda): 0.039 W/mK (számított érték)
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
              <span className="bg-[#008000] text-white p-2 rounded-full mb-2"><Wind size={18} /></span>
              <span className="text-[11px] text-slate-600 font-bold uppercase tracking-wider">Kiváló<br/>hangszigetelés</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
              <span className="bg-[#008000] text-white p-2 rounded-full mb-2"><Flame size={18} /></span>
              <span className="text-[11px] text-slate-600 font-bold uppercase tracking-wider">Megbízható<br/>tűzvédelem</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
              <span className="bg-[#008000] text-white p-2 rounded-full mb-2"><Sprout size={18} /></span>
              <span className="text-[11px] text-slate-600 font-bold uppercase tracking-wider">Környezetbarát<br/>80% újrahasznositott</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
              <span className="bg-[#008000] text-white p-2 rounded-full mb-2"><Home size={18} /></span>
              <span className="text-[11px] text-slate-600 font-bold uppercase tracking-wider">Hézagmentes<br/>kitöltés</span>
            </div>
          </div>
        </div>

        {/* Areas */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Technológia és Alkalmazás</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-[#008000] text-sm mb-1">Tetősík</h4>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">Legnagyobb előny, hogy ülepedés- és résmentesen oldja meg a feladatot. Hagyományosnál problémás az ülepedés, itt a befújás tökéletes eredményt ad.</p>
              
              <h4 className="font-bold text-[#008000] text-sm mb-1">Padlástér</h4>
              <p className="text-xs text-slate-600 leading-relaxed">Magas ár/érték mutató rosszul szigetelt padlások esetében. Fontos a résmentes, hőhíd nélküli felvitel.</p>
            </div>
            <div>
              <h4 className="font-bold text-[#008000] text-sm mb-1">Könnyűszerkezetes épületek</h4>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">A leghatékonyabb hőszigetelés érhető el. Résmentes és ülepedés biztos.</p>

              <h4 className="font-bold text-[#008000] text-sm mb-1">Kiemelkedő napsugárzás elleni védelem</h4>
              <p className="text-xs text-slate-600 leading-relaxed">Magas hőtároló képessége jelentősen késlelteti a sugárzó Nap melegének hőhatását.</p>
            </div>
          </div>
        </div>

      </div>

      {/* Right Column (4 cols) */}
      <div className="lg:col-span-4 flex flex-col space-y-6">
        
        {/* Table representation */}
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden flex-shrink-0">
          <h3 className="text-lg font-bold text-slate-900 mb-4">U érték <span className="text-xs text-slate-500 font-normal">(csak szigetelő)</span></h3>
          <table className="w-full text-xs text-slate-600 text-left">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="pb-2 font-bold text-[#008000]">Vastagság</th>
                <th className="pb-2 font-bold text-[#008000]">W/m²K</th>
              </tr>
            </thead>
            <tbody>
              {['10 cm|0.44', '12 cm|0.38', '14 cm|0.32', '16 cm|0.27', '18 cm|0.24', '20 cm|0.19', '24 cm|0.16', '28 cm|0.14', '32 cm|0.12'].map((row, i) => {
                const [cm, val] = row.split('|');
                return (
                  <tr key={i} className="border-b border-slate-100 last:border-none">
                    <td className="py-2.5 font-medium">{cm}</td>
                    <td className="py-2.5">{val}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Custom Info Box */}
        <div className="bg-white p-6 rounded-3xl border-l-4 border-l-blue-500 shadow-sm flex-1">
          <h4 className="text-blue-700 font-bold mb-2 text-sm uppercase tracking-wider">Páraszabályozás</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            A cellulóz-szigetelés képes nedvesség felvételére, majd annak leadására, ezzel szabályozva a belső tér páramennyiségét. Jó párafékező és szélzáró tulajdonsággal egészül ki.
          </p>
        </div>

      </div>
    </article>
  );
}
