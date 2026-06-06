import { useState } from "react";
import { CheckCircle2, Home, Leaf, Shield, ThermometerSnowflake, Wind, Zap } from "lucide-react";

type Variant = "general" | "loft" | "loft-pro" | "timber";

export default function Content() {
  const [selectedVariant, setSelectedVariant] = useState<Variant>("general");

  const variantContent = {
    "general": {
      title: "Knauf SUPAFIL",
      subtitle: "Nagy teljesítményű fújható üveggyapot — kényelem, energiatakarékosság és környezetvédelem egyben.",
      content: (
        <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Főbb előnyök</h3>
            <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6">
              <li className="flex items-center text-sm text-slate-600">
                <span className="w-1.5 h-1.5 bg-[#008000] rounded-full mr-3 shrink-0"></span> Hőhidak teljeskörű megszüntetése
              </li>
              <li className="flex items-center text-sm text-slate-600">
                <span className="w-1.5 h-1.5 bg-[#008000] rounded-full mr-3 shrink-0"></span> Kiváló akusztikai komfort
              </li>
              <li className="flex items-center text-sm text-slate-600">
                <span className="w-1.5 h-1.5 bg-[#008000] rounded-full mr-3 shrink-0"></span> Nem szolgál táptalajként gombáknak
              </li>
              <li className="flex items-center text-sm text-slate-600">
                <span className="w-1.5 h-1.5 bg-[#008000] rounded-full mr-3 shrink-0"></span> Változatlan épületmegjelenés
              </li>
              <li className="flex items-center text-sm text-slate-600">
                <span className="w-1.5 h-1.5 bg-[#008000] rounded-full mr-3 shrink-0"></span> Alacsony ülepedés, hosszú élettartam
              </li>
              <li className="flex items-center text-sm text-slate-600">
                <span className="w-1.5 h-1.5 bg-[#008000] rounded-full mr-3 shrink-0"></span> Nincs eltömődés bedolgozáskor
              </li>
            </ul>
        </div>
      )
    },
    "loft": {
      title: "SUPAFIL Loft",
      subtitle: "Ásványi alapanyagú, kötőanyagot nem tartalmazó, nem éghető, fújható üveggyapot szigetelés.",
      content: (
        <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
          <p>
            A Knauf Insulation által gyártott Supafil Loft épületek zárófödémeinek és nehezen hozzáférhető területeinek hézagmentesen befújható szigetelésére szolgál. Az anyagot közvetlenül a födém felületére, szabadon befújva kell beépíteni.
          </p>
          <p>
            Az anyag alkalmazásához speciális berendezés szükséges. A feldolgozást csak szakkivitelezők végezhetik. A szabványban előírt testsűrűség megfelelő tesztdoboz használatával állítható be.
          </p>
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center justify-between mt-4">
            <span className="font-semibold text-blue-900">Hővezetési tényező:</span>
            <span className="text-blue-700 font-bold">λD=0,045 W/m.K</span>
          </div>
        </div>
      )
    },
    "loft-pro": {
      title: "SUPAFIL Loft Pro",
      subtitle: "Prémium ásványi alapanyagú szigetelés professzionális felhasználásra.",
      content: (
        <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
          <p>
            A Knauf Insulation által gyártott Supafil Loft Plus/Supafil Loft Pro épületek zárófödémeinek és nehezen hozzáférhető területeinek hézagmentesen befújható szigetelésére szolgál.
          </p>
          <p>
            Az anyag alkalmazásához speciális berendezés szükséges. A feldolgozást csak szakkivitelezők végezhetik. A szabványban előírt testsűrűség megfelelő tesztdoboz használatával állítható be.
          </p>
          <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex items-center justify-between mt-4">
            <span className="font-semibold text-green-900">Hővezetési tényező:</span>
            <span className="text-green-700 font-bold">λD=0,037 W/m.K</span>
          </div>
        </div>
      )
    },
    "timber": {
      title: "SUPAFIL Timber Frame",
      subtitle: "Fehér színű, nem éghető, laza ásványgyapot szigetelőanyag üreges falakhoz.",
      content: (
        <div className="space-y-4 text-sm text-slate-600 leading-relaxed overflow-y-auto pr-2 custom-scrollbar" style={{maxHeight: "300px"}}>
          <h4 className="font-bold text-slate-800">Új fa- és fémvázas szerkezetek</h4>
          <p>
            Fa- és fémvázas új épületek falait könnyen és gyorsan szigetelhetők a fújható SUPAFIL TIMBER FRAME segítségével. A kiegészítőkkel kombinálva tökéletes megoldás légtömör épületek kialakításához.
          </p>
          <h4 className="font-bold text-slate-800 mt-4">Födémek és magastetők felújítása</h4>
          <p>
            Az üregek kitöltése mellett a födém és a tetőtér rejtett zugainak szigetelése is gyorsan és egyszerűen elvégezhető. A magastetőben a szarufák és szelemenek közé is bejuttatható.
          </p>
          <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex items-center justify-between mt-4">
            <span className="font-semibold text-orange-900">Hővezetési tényező:</span>
            <span className="text-orange-700 font-bold">λD=0,034 W/m.K</span>
          </div>
        </div>
      )
    }
  };

  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative h-full">
      {/* Left Column (8 cols) */}
      <div className="lg:col-span-8 flex flex-col space-y-6">
        
        {/* Intro */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col relative z-10 flex-1">
          {selectedVariant !== "general" && (
            <button 
              onClick={() => setSelectedVariant("general")}
              className="text-[#008000] text-xs font-bold uppercase tracking-wider mb-4 hover:underline text-left inline-flex items-center w-max"
            >
              ← Vissza az áttekintéshez
            </button>
          )}
          <div className="flex justify-between items-start mb-6 w-full">
            <div className="pr-4">
               <h1 className="text-3xl md:text-4xl font-light text-slate-900 mb-2">
                 {variantContent[selectedVariant].title.split(' ')[0]} <span className="font-bold text-[#008000]">{variantContent[selectedVariant].title.split(' ').slice(1).join(' ')}</span>
               </h1>
               <p className="text-slate-500 max-w-lg leading-relaxed italic text-sm">
                 {variantContent[selectedVariant].subtitle}
               </p>
            </div>
            {selectedVariant === "general" && (
              <div className="bg-[#008000] text-white p-3 rounded-2xl text-center shadow-lg shadow-green-200 shrink-0">
                 <span className="block text-2xl font-bold">25%</span>
                 <span className="text-[10px] uppercase font-bold tracking-tight">Megtakarítás</span>
              </div>
            )}
          </div>

          {selectedVariant === "general" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="block text-[#008000] font-bold text-lg mb-1">A1 Class</span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Tűzállósági besorolás</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="block text-[#008000] font-bold text-lg mb-1">Hidrofób</span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">Víztaszító szerkezet</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="block text-[#008000] font-bold text-lg mb-1">Eco-Friendly</span>
                <span className="text-[11px] text-slate-500 uppercase font-semibold">80% újrahasznosított üveg</span>
              </div>
            </div>
          )}

          {variantContent[selectedVariant].content}
        </div>

        {/* Certifications (from target theme) */}
        <div className="flex items-center justify-between px-4 pb-2">
          <div className="flex space-x-6 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default w-full overflow-x-auto custom-scrollbar">
            <span className="font-bold text-xl px-2">BBA</span>
            <span className="font-bold text-xl px-2">ACERMI</span>
            <span className="font-bold text-xl px-2">KOMO</span>
            <span className="font-bold text-xl italic font-serif text-blue-800 px-2 shrink-0">Eurofins Gold</span>
          </div>
        </div>

      </div>

      {/* Right Column (4 cols) */}
      <div className="lg:col-span-4 flex flex-col space-y-6">
        
        {/* Application Areas */}
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Felhasználási Területek</h3>
          <p className="text-slate-600 mb-4 text-xs">
            Teljes skálájú fújható szigetelési megoldások.
          </p>
          <ul className="space-y-2 text-slate-700 text-xs font-semibold relative z-10">
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 rounded bg-[#008000] mr-2"></div>
              Üreges falak
            </li>
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 rounded bg-[#008000] mr-2"></div>
              Vázas szerkezetek
            </li>
            <li className="flex items-center">
              <div className="w-1.5 h-1.5 rounded bg-[#008000] mr-2"></div>
              Borított gerendafödémek
            </li>
          </ul>
          <ThermometerSnowflake size={64} className="opacity-5 absolute -bottom-4 right-0 text-[#008000] pointer-events-none transform rotate-12" />
        </div>

        <div className="flex flex-col space-y-4 flex-1">
          {/* Card: Loft */}
          <div 
            onClick={() => setSelectedVariant("loft")}
            className={`p-5 rounded-2xl border shadow-sm relative overflow-hidden group cursor-pointer transition-all ${selectedVariant === 'loft' ? 'bg-[#f0fdf4] border-[#008000]' : 'bg-white border-slate-200 hover:border-[#008000]/50'}`}
          >
            <div className={`absolute top-0 left-0 w-1 h-full transition-colors ${selectedVariant === 'loft' ? 'bg-[#008000]' : 'bg-slate-200 group-hover:bg-[#008000]/50'}`}></div>
            <div className="flex items-center justify-between mb-3 ml-2">
              <h2 className={`font-bold text-sm uppercase tracking-wide ${selectedVariant === 'loft' ? 'text-[#008000]' : 'text-slate-900'}`}>SUPAFIL Loft</h2>
              <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded">0,045 W/m.K</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed ml-2">
              Zárófödémek és nehezen hozzáférhető területek hézagmentes szigetelésére.
            </p>
          </div>
          
          {/* Card: Loft Pro */}
          <div 
            onClick={() => setSelectedVariant("loft-pro")}
            className={`p-5 rounded-2xl border shadow-sm relative overflow-hidden group cursor-pointer transition-all ${selectedVariant === 'loft-pro' ? 'bg-[#f0fdf4] border-[#008000]' : 'bg-white border-slate-200 hover:border-[#008000]/50'}`}
          >
            <div className={`absolute top-0 left-0 w-1 h-full transition-colors ${selectedVariant === 'loft-pro' ? 'bg-[#008000]' : 'bg-slate-200 group-hover:bg-[#008000]/50'}`}></div>
            <div className="flex items-center justify-between mb-3 ml-2">
              <h2 className={`font-bold text-sm uppercase tracking-wide ${selectedVariant === 'loft-pro' ? 'text-[#008000]' : 'text-slate-900'}`}>SUPAFIL Loft Pro</h2>
              <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded">0,037 W/m.K</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed ml-2">
              Magasabb hőszigetelési érték, kifejezetten professzionális felhasználásra.
            </p>
          </div>

          {/* Card: Timber Frame */}
          <div 
            onClick={() => setSelectedVariant("timber")}
            className={`p-5 rounded-2xl border shadow-sm relative overflow-hidden group cursor-pointer transition-all ${selectedVariant === 'timber' ? 'bg-[#fff7ed] border-[#f97316]' : 'bg-white border-slate-200 hover:border-[#f97316]/50'}`}
          >
            <div className={`absolute top-0 left-0 w-1 h-full transition-colors ${selectedVariant === 'timber' ? 'bg-[#f97316]' : 'bg-slate-200 group-hover:bg-[#f97316]/50'}`}></div>
            <div className="flex items-center justify-between mb-3 ml-2">
              <h2 className={`font-bold text-sm uppercase tracking-wide ${selectedVariant === 'timber' ? 'text-[#f97316]' : 'text-slate-900'}`}>Timber Frame</h2>
              <span className="text-[10px] bg-orange-100 text-orange-700 font-bold px-2 py-0.5 rounded">0,034 W/m.K</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed ml-2">
              Új fa- és fémvázas szerkezetek, vázas falak és magastetők felújításához. 
            </p>
          </div>
        </div>

        {/* CTA Area */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden mt-auto">
          <div className="relative z-10">
            <h4 className="text-lg font-bold mb-2">Ingyenes tanácsadás</h4>
            <p className="text-xs text-slate-400 mb-4">Szakembereink segítenek a legoptimálisabb megoldás kiválasztásában.</p>
            <a href="mailto:info@infrahokep.hu" className="text-sm font-bold text-[#00FF00] underline">info@infrahokep.hu</a>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[#008000] opacity-30 rounded-full blur-2xl pointer-events-none"></div>
        </div>

      </div>
    </article>
  );
}
