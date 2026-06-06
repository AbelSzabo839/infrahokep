export default function TabAdatkezeles() {
  return (
    <article className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm relative z-10 w-full mb-8">
      <h1 className="text-3xl font-light text-slate-900 mb-6 border-b border-slate-100 pb-4">
         Adatkezelési <span className="font-bold text-[#008000]">tájékoztató</span>
      </h1>
      
      <div className="space-y-8 text-sm text-slate-600 leading-relaxed max-w-4xl">
        <section>
          <p>
            A(z) infrahokep.hu üzemeltetője ezúton tájékoztatja a honlap látogatóit a személyes adatok kezelése körében követett gyakorlatáról, az adatok védelme érdekében megtett szervezési és technikai intézkedéseiről, valamint a látogatók ezzel kapcsolatos jogairól, és azok érvényesítésének lehetőségeiről.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">Adatkezelő neve, elérhetőségei</h2>
          <ul className="list-none space-y-1">
            <li><strong>Az adatkezelő megnevezése:</strong> Infrahőkép Kft. (a továbbiakban: Adatkezelő)</li>
            <li><strong>Az adatkezelő címe:</strong> 8900 Zalaegerszeg Kispálhegyi u 14.</li>
            <li><strong>Az adatkezelő e-mail címe:</strong> info@fair-line.hu</li>
            <li><strong>Az adatkezelő telefonszáma:</strong> 06/30/9460075</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">A honlapon végzett adatkezelések jogszabályi háttere, jogalapja, célja, a kezelt személyes adatok köre, valamint az adatkezelés időtartama</h2>
          
          <h3 className="font-bold text-slate-700 mt-6 mb-2 text-base">A cookie-k használatával kapcsolatos tájékoztatás</h3>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2">Mi az a cookie?</h4>
          <p className="mb-4">
            Az Adatkezelő a honlap látogatása során úgynevezett cookie-kat (sütiket) használ. A cookie betűből és számokból álló információcsomag, amit honlapunk az Ön böngészőjének küld el azzal a céllal, hogy elmentse bizonyos beállításait, megkönnyítse a honlapunk használatát és közreműködik abban, hogy néhány releváns, statisztikai jellegű információt gyűjtsünk a látogatóinkról. A cookie-k (sütik) nem tartalmaznak személyes információkat, és nem alkalmasak az egyéni felhasználó azonosítására. A cookie-k (sütik) gyakran olyan egyéni azonosítót tartalmaznak - egy titkos, véletlenül generált számsort - amelyet az Ön eszköze tárol. Néhány cookie (süti) a honlap bezárása után megszűnik, néhány pedig hosszabb időre tárolásra kerül számítógépén.
          </p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2">A cookie-k jogszabályi háttere és jogalapja:</h4>
          <p className="mb-4">
            Az adatkezelés hátterét az információs önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII. törvény (Infotv.) és az elektronikus kereskedelmi szolgáltatások, valamint az információs társadalommal összefüggő szolgáltatások egyes kérdéseiről szóló 2001. évi CVIII. törvény rendelkezései jelentik. Az adatkezelés jogalapja az Infotv. 5. § (1) bekezdés a) pontjával összhangban az Ön hozzájárulása.
          </p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2">A honlap által használt cookie-k főbb jellemzői:</h4>
          <ul className="list-disc pl-5 space-y-4 mb-4">
            <li><strong>Munkamenet cookie:</strong> Ezek a cookie-k ideiglenesen aktiválódnak, amíg a böngészés folyik. Azaz, attól a pillanattól, amikor a felhasználó megnyitja a böngésző ablakot, addig a pillanatig, amíg be nem zárja azt. Amint bezárul a böngésző, minden munkamenet cookie törlődik. Munkamenet cookie-ban személyes adatot nem tárolunk.</li>
            <li><strong>Kosár cookie:</strong> a kosár tartalmát session cookie kezeli. Az oldalra érkezéskor a figyelmeztető ablakban elfogadja a cookiek tárolásáról szóló nyilatkozatot. Élettartama 365 nap.</li>
            <li><strong>Google Adwords cookie:</strong> Amikor valaki meglátogatja az oldalunkat, a látogató cookie-azonosítója hozzáadódik a remarketinglistához. A Google cookie-kat – például a NID és SID cookie-kat – használ a Google-termékekben, így például a Google Keresésben látható hirdetések testreszabásához. Az ilyen cookie-kat például arra használja, hogy megjegyezze az Ön legutóbbi kereséseit, az egyes hirdetők hirdetéseivel vagy a keresési eredményekkel való korábbi interakcióit, továbbá a hirdetők webhelyein tett látogatásait. Az AdWords konverziókövetés funkciója cookie-kat használ. A hirdetésből eredő értékesítések és egyéb konverziók követésére cookie-kat ment a felhasználó számítógépére, amikor az adott személy egy hirdetésre kattint. A cookie-k néhány gyakori alkalmazási módja: a hirdetések kiválasztása annak alapján, hogy mi a releváns az adott felhasználó esetén, a kampányok teljesítményéről szóló jelentések tökéletesítése, és a felhasználó által már megtekintett hirdetések megjelenítésének elkerülése.</li>
            <li><strong>Google Analytics cookie:</strong> A Google Analytics a Google elemző eszköze, amely abban segít a weboldalak és alkalmazások tulajdonosainak, hogy pontosabb képet kapjanak látogatóik tevékenységeiről. A szolgáltatás cookie-kat használhat, hogy információkat gyűjtsön és jelentést készítsen a weboldal használatára vonatkozó statisztikai adatokból anélkül, hogy egyénileg azonosítaná a látogatókat a Google számára. A Google Analytics által használt fő cookie a „__ga” cookie. A webhelyhasználati statisztikai adatokból készülő jelentések mellett a Google Analytics – az előbbiekben ismertetett néhány hirdetési cookie-val együtt – felhasználható arra is, hogy relevánsabb hirdetéseket jelenítsünk meg a Google-termékekben (például a Google Keresésben) és szerte az interneten.</li>
            <li><strong>Facebook pixel (Facebook cookie):</strong> A Facebook-képpont olyan kód, amelynek a segítségével a honlapon jelentés készül a konverziókról, célközönségek állíthatók össze, és az oldal tulajdonosa részletes elemzési adatokat kap a látogatók honlap használatáról. A Facebook remarketing pixel követőkód segítségével a weboldal látogatóinak személyre szabott ajánlatokat, hirdetéseket jeleníthet meg a Facebook felületén. A Facebook remarketing lista nem alkalmas személyazonosításra. A Facebook Pixellel / Facebook-képponttal kapcsolatosan további információt itt találhat: https://www.facebook.com/business/help/651294705016616</li>
          </ul>
          
          <p className="mb-4">
            Amennyiben Ön nem fogadja el a cookie-k használatát, akkor bizonyos funkciók nem lesznek elérhetőek az Ön számára. A cookie-k törléséről bővebb tájékoztatást az alábbi linkeken találhat:
          </p>
          <ul className="list-none space-y-1 mb-8">
            <li>Internet Explorer: <a href="http://windows.microsoft.com/en-us/internet-explorer/delete-manage-cookies#ie=ie-11" className="text-blue-600 hover:underline break-all">http://windows.microsoft.com/en-us/internet-explorer/delete-manage-cookies#ie=ie-11</a></li>
            <li>Firefox: <a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" className="text-blue-600 hover:underline break-all">https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer</a></li>
            <li>Chrome: <a href="https://support.google.com/chrome/answer/95647?hl=en" className="text-blue-600 hover:underline break-all">https://support.google.com/chrome/answer/95647?hl=en</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">A megrendeléssel és a számlázással kapcsolatos adatkezelés</h2>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2">Az adatkezelés jogszabályi háttere és jogalapja</h4>
          <p className="mb-4">Az adatkezelés hátterét az információs önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII. törvény (Infotv.) és a számvitelről szóló 2000. évi C. törvény (Sztv.) rendelkezései jelentik. Az adatkezelés jogalapja az Infotv. 5. § (1) bekezdés a) pontjával összhangban az Ön hozzájárulása, valamint – hozzájárulása visszavonása esetén – az Infotv. 6 § (5) bekezdése a) pontja alapján az Adatkezelőt terhelő, Sztv-ben megfogalmazott jogi kötelezettség teljesítése.</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2">Az adatkezelés célja:</h4>
          <p className="mb-4">A jogszabályoknak megfelelő számla kiállítása és a számviteli bizonylat-megőrzési kötelezettség teljesítése. Az Sztv. 169. § (1)-(2) bekezdése alapján a gazdasági társaságoknak a könyvviteli elszámolást közvetlenül és közvetetten alátámasztó számviteli bizonylatot meg kell őrizniük</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2">A kezelt adatok köre:</h4>
          <p className="mb-4">Név, cím, e-mail cím, telefonszám. Cégek esetén adószám is</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2">Az adatkezelés időtartama:</h4>
          <p className="mb-4">A kiállított számlákat az Sztv. 169. § (2) bekezdése alapján a számla kiállításától számított 8 évig meg kell őrizni. Tájékoztatjuk arról, hogy amennyiben a számla kiállításához adott hozzájárulását visszavonja, az Adatkezelő az Infotv. 6. § (5) bekezdés a) pontja alapján jogosult a számla kiállítása során megismert személyes adatait 8 évig megőrizni.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">Az áruszállításhoz kapcsolódó adatkezelés</h2>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2">Az adatkezelés jogszabályi háttere és jogalapja:</h4>
          <p className="mb-4 text-red-600">Az adatkezelés hátterét az információs önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII. törvény (Infotv.) előírásai jelentik. Az adatkezelés jogalapja az Infotv. 5. § (1) bekezdés a) pontjával összhangban az Ön hozzájárulása</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2 text-red-600">Az adatkezelés célja</h4>
          <p className="mb-4 text-red-600">Az áruszállítás esetében az adatkezelés célja az, hogy a megrendelt árut az Ön igényéhez alkalmazkodva szerződéses partnerünk közreműködésével kiszállítsuk az Ön számára</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2 text-red-600">A kezelt adatok köre</h4>
          <p className="mb-4 text-red-600">Név, cím, e-mail cím, telefonszám</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2 text-red-600">Az adatkezelés időtartama</h4>
          <p className="mb-4 text-red-600">Az Adatkezelő az adatokat a megrendelt áru kiszállításának időtartamáig kezeli</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">A hírlevél-küldéssel kapcsolatos adatkezelés</h2>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2 text-red-600">Az adatkezelés jogszabályi háttere és jogalapja</h4>
          <p className="mb-4 text-red-600">Az adatkezelés hátterét az információs önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII. törvény (Infotv.) és a gazdasági reklámtevékenység alapvető feltételeiről és egyes korlátairól szóló 2008. évi XLVIII. törvény (Grt.) jelentik. Az adatkezelés jogalapja az Infotv. 5. § (1) bekezdés a) pontjával és a Grt. 6. § (1)-(2) bekezdésével összhangban az Ön hozzájárulása</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2 text-red-600">Az adatkezelés célja</h4>
          <p className="mb-4 text-red-600">Az adat kezelésének célja az, hogy értesüljön a legfrissebb és legjobb ajánlatokról, akciókról. Tájékoztatjuk arról, hogy a hírlevélben nem csak az Adatkezelő, hanem más gazdasági társaságok reklámjait is elhelyezzük, azonban számukra az Ön személyes adatait nem adjuk át, nem továbbítjuk</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2 text-red-600">A kezelt adatok köre</h4>
          <p className="mb-4 text-red-600">Név, cím, e-mail cím, telefonszám</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2 text-red-600">Az adatkezelés időtartama</h4>
          <p className="mb-4 text-red-600">Az érintett hozzájárulásának visszavonásáig</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">A regisztrációval együtt járó adatkezelés</h2>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2 text-red-600">Az adatkezelés jogszabályi háttere és jogalapja</h4>
          <p className="mb-4 text-red-600">Az adatkezelés hátterét az információs önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII. törvény (Infotv.) és a Polgári Törvénykönyvről szóló 2013. évi V. törvény (Ptk.) jelentik. Az adatkezelés jogalapja az Infotv. 5. § (1) bekezdés a) pontjával összhangban az Ön hozzájárulása</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2 text-red-600">Az adatkezelés célja</h4>
          <p className="mb-4 text-red-600">A regisztráció során megadott adatok tárolásával az Adatkezelő kényelmesebb szolgáltatást tud biztosítani (pl. az érintett adatait újabb vásárláskor nem kell ismét megadni</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2 text-red-600">A kezelt adatok köre</h4>
          <p className="mb-4 text-red-600">Az adatkezelés során az Adatkezelő az Ön nevét, lakcímét, telefonszámát, e-mail címét, a megvásárolt termék jellemzőit és a vásárlás időpontját kezeli.</p>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2 text-red-600">Az adatkezelés időtartama:</h4>
          <p className="mb-4 text-red-600">A hozzájárulásának visszavonásáig.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">További adatkezelések</h2>
          <p className="mb-2">Amennyiben az Adatkezelő további adatkezelést kíván végezni, akkor előzetes tájékoztatatást nyújt az adatkezelés lényeges körülményeiről (adatkezelés jogszabályi háttere és jogalapja, az adatkezelés célja, a kezelt adatok köre, az adatkezelés időtartama.</p>
          <p className="mb-4">Tájékoztatjuk Önt arról, hogy a hatóságok törvényi felhatalmazáson alapuló, írásbeli adatkéréseit az Adatkezelőnek teljesítenie kell. Az Adatkezelő az adattovábbításokról az Infotv. 15. § (2)-(3) bekezdésével összhangban nyilvántartást vezet (mely hatóságnak, milyen személyes adatot, milyen jogalapon, mikor továbbított az Adatkezelő), amelynek tartalmáról kérésére az Adatkezelő tájékoztatást nyújt, kivéve, ha a tájékoztatását törvény kizárja.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">Adatfeldolgozó igénybevételéről és az adatkezeléshez kapcsolódó tevékenységükről</h2>
          
          <h4 className="font-semibold text-slate-700 mt-4 mb-2">A személyes adatok tárolása:</h4>
          <p className="mb-2">Szerver szolgáltatója: Hetzner Online GmbH<br/>Címe: Industriestr. 25, 91710 Gunzenhausen, Deutschland</p>

          <h4 className="font-semibold text-slate-700 mt-6 mb-2 text-red-600">Az áruszállítással összefüggő adatfeldolgozói tevékenység</h4>
          <p className="mb-1 text-red-600">Az adatfeldolgozó megnevezése: ................</p>
          <p className="mb-1 text-red-600">Az adatfeldolgozó székhelye: ...............</p>
          <p className="mb-1 text-red-600">Az adatfeldolgozó telefonszáma: ...........</p>
          <p className="mb-2 text-red-600">Az adatfeldolgozó e-mail címe: ................</p>
          <p className="mb-4 text-red-600">Az Adatfeldolgozó az Adatkezelővel kötött írásbeli szerződés alapján közreműködik a megrendelt áru kiszállításában. Ennek során az Adatfeldolgozó a vevő nevét, címét és a telefonszámát a megrendelt áru kiszállításának időtartamáig kezelheti, ezt követően haladéktalanul törli.</p>

          <h4 className="font-semibold text-slate-700 mt-6 mb-2 text-red-600">Hírlevélküldéssel összefüggő adatfeldolgozói tevékenység</h4>
          <p className="mb-1 text-red-600">Hírlevélküldő rendszert üzemeltető cég neve: .......................</p>
          <p className="mb-1 text-red-600">Hírlevélküldő rendszert üzemeltető cég székhelye: .......................</p>
          <p className="mb-1 text-red-600">Hírlevélküldő rendszert üzemeltető cég telefonszáma: ..........</p>
          <p className="mb-2 text-red-600">Hírlevélküldő rendszert üzemeltető cég e-mail címe: ...........</p>
          <p className="mb-4 text-red-600">Az Adatfeldolgozó az Adatkezelővel kötött szerződés alapján közreműködik a hírlevelek kiküldésében. Ennek során az Adatfeldolgozó az érintett nevét és e-mailcímét a hírlevélküdéshez szükséges mértékben kezeli, az érintett kérésére azt haladéktalanul törli.</p>

          <h4 className="font-semibold text-slate-700 mt-6 mb-2 text-red-600">Könyveléssel kapcsolatos adatkezelés</h4>
          <p className="mb-1 text-red-600">Az adatfeldolgozó megnevezése: ...............</p>
          <p className="mb-1 text-red-600">Az adatfeldolgozó székhelye: ...................</p>
          <p className="mb-1 text-red-600">Az adatfeldolgozó telefonszáma: ...............</p>
          <p className="mb-2 text-red-600">Az adatfeldolgozó e-mail címe: .................</p>
          <p className="mb-4 text-red-600">Az Adatfelodolgozó az Adatkezelővel kötött írásbeli szerződés alapján közreműködik a számlviteli bizonylatok könyvelésében. Ennek során az Adatfeldolgozó az érintett nevét és címét a számviteli nyilvántartáshoz szükséges mértékben, a Sztv. 169. § (2) bekezdésének megfelelő időtartamban kezeli, ezt követően haladéktalanul törli.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">Adatbiztonsági intézkedések</h2>
          <p>Az Adatkezelő kijelenti, hogy megfelelő biztonsági intézkedéseket hozott annak érdekében, hogy a személyes adatok védje a jogosulatlan hozzáférés, megváltoztatás, továbbítás, nyilvánosságra hozatal, törlés vagy megsemmisítés, valamint a véletlen megsemmisülés és sérülés, továbbá az alkalmazott technika megváltozásából fakadó hozzáférhetetlenné válás ellen.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">Az adatkezelés során Önt megillető jogok</h2>
          <p className="mb-3">Az adatkezelés időtartamán belül Önt megilleti:</p>
          <ul className="list-disc pl-5 space-y-1 mb-4">
            <li>a tájékoztatáshoz való jog,</li>
            <li>az adatok helyesbítéséhez való jog,</li>
            <li>az adatok törléséhez való jog,</li>
            <li>az adatok zárolásához való jog,</li>
            <li>a tiltakozás joga.</li>
          </ul>
          <p className="mb-4">
            Ön az adatkezelés időtartamán belül tájékoztatást kérhet az Adatkezelőtől a személyes adatai kezeléséről. Az Adatkezelő a kérelem benyújtásától számított legrövidebb idő alatt, legfeljebb azonban 25 napon belül írásban, közérthető formában tájékoztatja Önt a kezelt adatokról, az adatkezelés céljáról, jogalapjáról, időtartamáról, továbbá – amennyiben az adatok továbbítására is sor került – arról, hogy kik és milyen célból kapják vagy kapták meg az adatokat.
          </p>
          <p className="mb-4">
            Ön az adatkezelés időtartamán belül kérheti, hogy az Adatkezelő a személyes adatait helyesbítse. A kérésének az Adatkezelő legkésőbb 15 napon belül eleget tesz.
          </p>
          <p className="mb-4">
            Önnek lehetősége van a személyes adatainak törlését kérni, amelynek az Adatkezelő legkésőbb 15 napon belül eleget tesz. A törlés joga nem terjed ki arra, ha az Adatkezelőt törvény kötelezi az adatok további tárolására, illetve arra az esetre, sem ha az Infotv. 6. § (5) bekezdésével összhangban az Adatkezelő jogosult a személyes adatok további kezelésére (így például a számlázással összefüggésben).
          </p>
          <p className="mb-4">
            Ön kérheti, hogy az Adatkezelő zárolja a személyes adatot, ha az adatok végleges törlés sértené az érintett jogos érdekeit. Az így zárolt személyes adat kizárólag addig kezelhető, ameddig fennáll az az a cél, amely a személyes adat törlését kizárta.
          </p>
          <p className="mb-2">Ön tiltakozhat személyes adatának kezelése ellen,</p>
          <ul className="list-disc pl-5 space-y-2 mb-4">
            <li>ha a személyes adatok kezelése vagy továbbítása kizárólag az Adatkezelőre vonatkozó jogi kötelezettség teljesítéséhez vagy az Adatkezelő, adatátvevő vagy harmadik személy jogos érdekének érvényesítéséhez szükséges, kivéve kötelező adatkezelés esetén és az Infotv. 6. § (5) bekezdésében foglalt esetben;</li>
            <li>ha a személyes adat felhasználása vagy továbbítása – az Ön hozzájárulása nélkül – közvetlen üzletszerzés, közvélemény-kutatás vagy tudományos kutatás céljára történik.</li>
          </ul>
          <p>
            Az Adatkezelő a tiltakozást a kérelem benyújtásától számított legrövidebb időn belül, de legfeljebb 15 napon belül megvizsgálja, annak megalapozottsága kérdésében döntést hoz, és döntéséről Önt írásban tájékoztatja. Ha az adatkezelő az érintett helyesbítés, zárolás vagy törlés iránti kérelmét nem teljesíti, a kérelem kézhezvételét követő 25 napon belül írásban vagy az érintett hozzájárulásával elektronikus úton közli a helyesbítés, zárolás vagy törlés iránti kérelem elutasításának ténybeli és jogi indokait.
          </p>
        </section>
        
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">Jogorvoslati lehetőségek</h2>
          <p className="mb-4">
            Amennyiben Ön szerint az Adatkezelő megsértette valamely, az adatkezelésre vonatkozó törvényi rendelkezést, vagy nem teljesítette valamely kérelmét, akkor vélelmezett jogellenes adatkezelés megszüntetése érdekében a Nemzeti Adatvédelmi és Információszabadság Hatóság vizsgálati eljárását kezdeményezheti (levelezési cím: 1530 Budapest, Pf.: 5., e-mail: ugyfelszolgalat@naih.hu).
          </p>
          <p>
            Tájékoztatjuk emellett arról is, hogy az adatkezelésre vonatkozó törvényi rendelkezések megsértése esetén, vagy ha az Adatkezelő nem teljesítette valamely kérelmét, akkor az Adatkezelővel szemben bírósághoz fordulhat.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">Adatvédelmi nyilvántartásba történő bejelentkezés</h2>
          <p>
            Az Infotv. rendelkezései értelmében az Adatkezelőnek bizonyos adatkezeléseit be kell jelentenie az adatvédelmi nyilvántartásba.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-3 text-[#008000]">Adatkezelési tájékoztató módosítása</h2>
          <p>
            Az Adatkezelő fenntartja a jogot, hogy jelen adatkezelési tájékoztatót módosítsa. A honlap módosítás hatálybalépését követő használatával elfogadja a módosított adatkezelési tájékoztatót.
          </p>
        </section>
      </div>
    </article>
  );
}
