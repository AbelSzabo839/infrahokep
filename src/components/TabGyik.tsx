import { ChevronDown } from "lucide-react";

export default function TabGyik() {
  const faqs = [
    {
      q: "A nyílt befújásánál, járható marad-e a felület,...",
      a: "A szigetelés nem keményedik meg, nem lesz lépésálló, mivel sok levegő van közötte, ami biztosítja a kiváló szigetelést."
    },
    {
      q: "Ingatlan vásárlása esetén érdemes-e hőkamerával...",
      a: "Egyértelműen igen a válasz, mert a hőkamera segítségével minden szemmel nem látható hiba kimutatható."
    },
    {
      q: "Mi a Thermalite?",
      a: "A Thermalite egy forradalmian új festékadalék, ami hőszigetelő tulajdonsággal ruházza fel a festékeket. Akár 25%-kal csökkenti az energiafelhasználás szükségletét. Ugrásszerűen csökken a hőveszteség a falakon és a mennyezeten keresztül, ami a fűtésszámlán is megmutatkozik."
    },
    {
      q: "Miért jó a befújásos cellulózszigetelés?",
      a: "Egyrészt a résmentes szigetelésnek köszönhetően az üveg- vagy kőzetgyapottal történő szigeteléshez képest akár 20-25%-al is jobban szigetelhet, másrészt nem kell attól félni, hogy 10 év múlva újra kell szigetelni a levált vagy elcsúszott szigetelés miatt."
    },
    {
      q: "Miért válasszam a cellulóz hőszigetelést?",
      a: "A cellulóz hőszigetelés környezetbarát, válogatott, újrafelhasznált újságpapír feldolgozásával készül. A technológia egyszerű, maga a hőszigetelési folyamat a lakók számára kevés felfordulással jár, rövid idő alatt megoldható és kiváló eredményt biztosít, hosszú távon megoldást jelent a hőszigetelési problémákra."
    },
    {
      q: "Mit mutat meg a hőkamerás felvétel egy adott ép...",
      a: "Hőkamera segítségével feltérképezhetőek az épület olyan, szabad szemmel nem látható hibái, mint a hőszigetelési hiányosságok, hőhidak, rosszul záró/működő nyílászárók, padló-vagy falfűtés hibái stb. Az eredmények felhasználásával egyszerűen, a pontos helyen történő beavatkozás révén megszüntethetőek, illetve megelőzhetőek a további problémák."
    }
  ];

  return (
    <article className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm relative z-10 w-full mb-8">
      <h1 className="text-3xl font-light text-slate-900 mb-8 border-b border-slate-100 pb-4">
         <span className="font-bold text-[#008000]">Gy.I.K.</span>
      </h1>
      
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-slate-50 border border-slate-100 rounded-2xl p-6 group">
            <h3 className="text-sm font-bold text-slate-800 mb-3 flex justify-between items-start">
              <span>{faq.q}</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-200 pt-3">
              {faq.a}
            </p>
          </div>
        ))}
      </div>
      
    </article>
  );
}
