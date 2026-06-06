import { Landmark, MapPin, Mail, Server } from "lucide-react";

export default function TabImpresszum() {
  return (
    <article className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm relative z-10 w-full mb-8">
      <h1 className="text-3xl font-light text-slate-900 mb-8 border-b border-slate-100 pb-4">
         <span className="font-bold text-[#008000]">Impresszum</span>
      </h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="flex items-start">
            <Landmark className="w-5 h-5 text-[#008000] mt-1 mr-4 shrink-0" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Cégadatok</h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex justify-between border-b border-slate-50 pb-2">
                  <span className="font-semibold text-slate-500">Cégnév:</span>
                  <span>Infrahőkép Kft.</span>
                </li>
                <li className="flex justify-between border-b border-slate-50 pb-2">
                  <span className="font-semibold text-slate-500">Adószám:</span>
                  <span>14871371-2-20</span>
                </li>
                <li className="flex justify-between border-b border-slate-50 pb-2">
                  <span className="font-semibold text-slate-500">Cégjegyzékszám:</span>
                  <span>20-09-069831</span>
                </li>
                <li className="flex justify-between border-b border-slate-50 pb-2">
                  <span className="font-semibold text-slate-500">Nyilvántartásba vevő hatóság:</span>
                  <span>ZM. Cégbíróság</span>
                </li>
                <li className="flex justify-between border-b border-slate-50 pb-2">
                  <span className="font-semibold text-slate-500">Létesítő okirat kelte:</span>
                  <span>2009/08/13</span>
                </li>
                <li className="flex justify-between pb-2">
                  <span className="font-semibold text-slate-500">Képviselő:</span>
                  <span>Győrfi Endre</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-start">
            <MapPin className="w-5 h-5 text-[#008000] mt-1 mr-4 shrink-0" />
            <div className="w-full">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Elérhetőségek</h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex flex-col border-b border-slate-50 pb-2">
                  <span className="font-semibold text-slate-500 mb-1">Cím:</span>
                  <span>Zalaegerszeg, Kispálhegyi u. 14</span>
                </li>
                <li className="flex flex-col border-b border-slate-50 pb-2">
                  <span className="font-semibold text-slate-500 mb-1">Levelezési cím:</span>
                  <span>8900. Zalaegerszeg, Kispálhegyi u. 14.</span>
                </li>
                <li className="flex justify-between pt-1">
                  <span className="font-semibold text-slate-500">Email cím:</span>
                  <a href="mailto:info@infrahokep.hu" className="text-[#008000] hover:underline">info@infrahokep.hu</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex items-start bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <Server className="w-5 h-5 text-slate-400 mt-1 mr-4 shrink-0" />
            <div className="w-full">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Tárhelyszolgáltató</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex flex-col">
                  <span className="font-semibold text-slate-500">Név:</span>
                  <span>Hetzner Online GmbH</span>
                </li>
                <li className="flex flex-col mt-1">
                  <span className="font-semibold text-slate-500">Címe:</span>
                  <span>Industriestr. 25, 91710 Gunzenhausen, Deutschland</span>
                </li>
                <li className="flex flex-col mt-1">
                  <span className="font-semibold text-slate-500">Email címe:</span>
                  <a href="mailto:support@hetzner.com" className="text-blue-600 hover:underline">support@hetzner.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
