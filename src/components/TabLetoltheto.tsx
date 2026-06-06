import { FolderOpen } from "lucide-react";

export default function TabLetoltheto() {
  return (
    <article className="h-full pt-12 pb-16">
      <div className="bg-white rounded-3xl p-12 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center h-full min-h-[400px]">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
          <FolderOpen size={40} className="text-slate-300" />
        </div>
        <h1 className="text-2xl font-light text-slate-900 mb-4">
          <span className="font-bold text-[#008000]">Rendszerüzenet</span>
        </h1>
        <p className="text-slate-500 mb-6 max-w-md mx-auto leading-relaxed text-sm">
          Még nincsen feltöltött tartalom. <br/><br/>
          Cégünkkel kapcsolatos részletes információkat a menürendszer használatával érhet el.
          Amennyiben további megválaszolatlan kérdései vannak, jelezze az alábbi e-mail címen:
        </p>
        <a href="mailto:info@infrahokep.hu" className="text-sm font-bold text-[#008000] hover:underline mb-8">
          info@infrahokep.hu
        </a>
      </div>
    </article>
  );
}
