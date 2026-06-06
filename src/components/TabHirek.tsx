export default function TabHirek() {
  const news = [
    {
      title: "Napelemes rendszer a Göcsej Palatinus éttermen",
      date: "2022. július 26., 13:23",
      summary: "A Göcsej Palatinus épületére is már másképpen süt a nap!",
      image: "https://infrahokep.hu/images/news/tn2/f544b312.jpg"
    },
    {
      title: "Egy elégedett ügyfél levele....",
      date: "2014. június 25., 11:43",
      summary: "Egy évvel ezelőtt készült el a CELLULÓZ HŐSZIGETELÉS.....",
      image: "https://infrahokep.hu/images/news/tn2/543490bd.jpg"
    },
    {
      title: "Ezért jobb befektetés a családi ház felújítása,...",
      date: "2014. május 25., 11:45",
      summary: "Január elsejétől minden tulajdonosnak kötelező energetikai tanúsítványt készí...",
      image: "https://infrahokep.hu/images/news/tn2/f228a6b4.jpg"
    },
    {
      title: "Hőhídak",
      date: "2014. április 25., 11:45",
      summary: "Az épületfizika meghatározása szerint hőhidak az épülethatároló szerkezetek a...",
      image: "https://infrahokep.hu/images/news/tn2/875a6042.jpg"
    },
    {
      title: "Még vannak lehetőségek.....",
      date: "2014. március 30., 15:43",
      summary: "Ámon Ada, az Energiaklub képviselője elmondta, a magyar épületekben rejlő ene...",
      image: "https://infrahokep.hu/images/news/tn2/94d785f5.jpg"
    },
    {
      title: "Villany vagy Gáz? Elektromos vagy gáz fűtés? Tu...",
      date: "2014. március 02., 15:45",
      summary: "Villany vagy Gáz? Elektromos vagy gáz fűtés? Tudja meg miért érdemes elektro...",
      image: "https://infrahokep.hu/images/news/tn2/658c88ae.jpg"
    },
    {
      title: "Jelenleg nem kap állami támogatást, aki napelem...",
      date: "2014. március 02., 15:45",
      summary: "Jelenleg nem kap állami támogatást, aki napelemet szerel a házára 2011. 03. ...",
      image: "https://infrahokep.hu/images/news/tn2/2ec99158.jpg"
    },
    {
      title: "Szakértői együttműködés a Carlo Kőcentrum és Bu...",
      date: "2014. január 30., 15:46",
      summary: "Optimális műszaki megoldási rendszerek természetes kőburkolattal lábazati hős...",
      image: "https://infrahokep.hu/images/news/tn2/6ce22d9d.jpg"
    }
  ];

  return (
    <article className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm relative z-10 w-full mb-8">
      <h1 className="text-3xl font-light text-slate-900 mb-8 border-b border-slate-100 pb-4">
         <span className="font-bold text-[#008000]">Hírek</span>
      </h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        {news.map((item, idx) => (
          <div key={idx} className="flex flex-col sm:flex-row gap-4 border border-slate-100 p-4 rounded-2xl bg-white hover:border-[#b3a654] transition-colors group shadow-sm">
            <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-slate-200">
               <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            </div>
            <div className="flex flex-col justify-between flex-1 py-1">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1 leading-snug">{item.title}</h3>
                <p className="text-[10px] text-slate-400 font-mono mb-2">{item.date}</p>
                <p className="text-xs text-slate-600 line-clamp-2">{item.summary}</p>
              </div>
              <button className="bg-[#b3a654] text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-lg w-max mt-3 hover:bg-[#9a8c3e] transition-colors">
                Részletek
              </button>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
