import { ArrowRight } from "lucide-react";

export default function TabBemutatkozas() {
  return (
    <article className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm relative z-10 w-full mb-8">
      <h1 className="text-3xl font-light text-slate-900 mb-8 border-b border-slate-100 pb-4">
        <span className="font-bold text-[#008000]">Bemutatkozás</span>
      </h1>

      <div className="flex flex-col md:flex-row gap-8 mb-10">
        {/* Promo banner on left/top */}
        <div className="md:w-1/2">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-sm relative group block">
            <img src="https://admin.webgenerator.hu/uploads_customer/11111643/lakossagi_2_5millios.jpg" alt="Lakossági Pályázat" className="w-full h-auto object-cover" />
            <div className="p-6">
              <h3 className="font-bold text-lg text-slate-900 mb-2">Otthoni Energiatároló Program</h3>
              <p className="text-sm text-slate-600 mb-4">
                Lakossági felhasználók részére 100%-os állami támogatás érhető el inverter cserére és energiatárolók telepítésére!
              </p>
              <p className="text-sm font-bold text-[#008000] mb-4">
                2 500 000 Ft vissza nem térítendő támogatásra lehet pályázni – AKÁR ÖNERŐ NÉLKÜL
              </p>
              <ul className="text-xs text-slate-600 space-y-1 mb-4">
                <li>- A pályázónak az adott ingatlanba bejelentett, magyarországi állandó lakcímmel kell rendelkeznie.</li>
                <li>- Érintett lakóingatlanhoz vállalkozás semmilyen formában nem kötődhet.</li>
                <li>- Pályázatok beadása 2026. február 2-től</li>
              </ul>
              <p className="text-xs text-slate-600 mb-5">
                Széleskörű szakmai tapasztalat, választható minőségi csomagok, ingyenes előminősítés, pályázati adminisztráció és komplex kivitelezés az Infrahőkép Kft-nél!
              </p>
              <a 
                href="https://r3.minicrm.hu/Form-77764-0guy102ngs13qhjknaji0szz2c5im7?fbclid=IwY2xjawP7s8VleHRuA2FlbQIxMABicmlkETFBenQ5UlcyczYxM2YzNWFtc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHqCMlpHxYpOKuYJynTfY5m_PRix3C8c9CyJYF87KfPkD16bPQgryFGud-Pid_aem_eLA-jQbWPd8_u3TGL7vtJw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-[#b3a654] font-bold text-sm hover:text-[#9a8c3e] transition-colors"
              >
                Kérjük, szíveskedjen kitölteni az adatbekérő űrlapot <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Intro text on right/bottom */}
        <div className="md:w-1/2 space-y-4 text-sm text-slate-700 leading-relaxed">
          <p className="font-bold">
            Az Infrahőkép kft. egy olyan vállalkozás, mely célul tűzte ki az energiafelhasználás optimalizálását és az emberi élettér, lakótér komfortosabbá tételét.
          </p>
          <p>Cégünk a fent említett problémák megoldására 4 különböző területen nyújt szolgáltatást:</p>
          <ul className="list-disc pl-5 space-y-2 text-slate-600">
            <li><strong className="text-slate-700">A Caleo Carbon-Ezüst technológiás felületfűtésnek</strong> egyedülálló lehetőségeket teremtenek a modern építőipar számára. Beépítési lehetőségeink között padlófűtés, mennyezetfűtés, falonkívüli infrapaneles fűtési megoldás szerepel. Energiatakarékos megoldás, sokoldalú felhasználással, kivitelezése gyors és egyszerű. Vezérlése programozható, könnyen kezelhető, illetve távoli vezérlést tesz lehetővé Ios, Android alapú okostelefonokról egyaránt.</li>
            <li><strong className="text-slate-700">A cellulóz hőszigetelő rendszer</strong> befújásos technikája lehetővé teszi a hőhídmentes és ülepedés biztos természetbarát hőszigetelést, mely a nehezen elérhető üregeket is tökéletesen kitölti.</li>
            <li><strong className="text-slate-700">Fotovoltaikus azaz Napelemes rendszereink</strong> tervezésével, méretezésével, kivitelezésével, illetve teljeskörű ügyintézésével tesszük lehetővé, hogy otthona villamosenergia használatának teljes vagy akár csak részleges hányadát állítsuk elő, így akár fűtési rendszerünkel kombinálva a legmagasabb költséghatékonyságot érhetjük el.</li>
            <li>Illetve épületek <strong>termográfiai vizsgálata</strong>, mely feltárja a hiányosságokat egy professzionális hőkamera segítségével.</li>
            <li>Negyedik a NASA által kifejlesztett, Magyarországon még újdonságnak számító <strong>Ecomix hőszigetelő festékadalék</strong>, mely alkalmazása révén segít spórolni a fűtésszámlán és megszünteti a páralecsapódás, penészesedés előfordulását.</li>
          </ul>
          <p>
            Mint tudjuk a háztartások energiafelhasználásának nagy részét a fűtés teszi ki. A megfelelő hőszigetelő rendszer alkalmazásával soha nem várt költségeket és energiát takaríthatunk meg, nem beszélve a környezetbe juttatott káros anyag kibocsátásának csökkentéséről.
          </p>
          <p>
            Földünk rohamosan csökkenő energiakészlete, az egyre növekvő energia árak és az egyre súlyosabb következményeket okozó globális felmelegedés miatt változtatnunk kell energiapazarló szemléletünkön.
          </p>
          <p>
            Bízunk benne, hogy sikerült felkelteni érdeklődését és reméljük, még sok fontos információt talál oldalunkon, mely segítséget nyújt Önnek a hőszigetelés, energia megtakarítás terén felmerülő kérdéseinek megválaszolásában.
          </p>
          <p className="font-bold text-[#008000] italic">
            Amennyiben kérdése, kérése van, vegye fel a kapcsolatot munkatársunkkal!
          </p>

          <div className="pt-4">
            <a href="https://www.facebook.com/infrahokep.hu/?locale=hu_HU" target="_blank" rel="noopener noreferrer" className="bg-[#3b5998] text-white px-6 py-2.5 rounded-full text-[11px] font-bold uppercase flex items-center tracking-widest hover:bg-[#2d4373] transition-colors shadow-sm w-max">
              <span className="mr-2 border border-white rounded-sm w-4 h-4 flex items-center justify-center font-serif leading-none pb-0.5">f</span>
              Facebook
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
