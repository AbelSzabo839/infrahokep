import React, { useState } from "react";
import { Check, Mail, Phone, Calendar } from "lucide-react";

interface Props {
  setActiveTab: (tab: string) => void;
}

export default function TabAjanlatkeres({ setActiveTab }: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      const services = [];
      const checkboxes = e.currentTarget.querySelectorAll('input[type="checkbox"][name="services"]:checked');
      checkboxes.forEach(cb => services.push((cb.nextElementSibling as HTMLElement).innerText));
      
      const payload = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        location: formData.get('location'),
        services: services,
        message: formData.get('message')
      };

      const webhookUrl = 'https://script.google.com/macros/s/AKfycbw-RtRpuZxkL2WL9YVBUG5bq8GpUqTOWHtoz7PYnapzrnbMRm0GFaP_th1FNtFMyFLEig/exec';
      
      await fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      alert("Sikeresen elküldve! Munkatársunk hamarosan felveszi Önnel a kapcsolatot.");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      alert("Hálózati hiba történt.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative h-full">
      {/* Left Column (8 cols) */}
      <div className="lg:col-span-8 flex flex-col space-y-6">
        
        {/* Form Container */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm relative z-10">
          <div className="mb-6 border-b border-slate-100 pb-4">
            <h1 className="text-2xl font-light text-slate-900 mb-2">
              <span className="font-bold text-[#008000]">Ajánlatkérés</span>
            </h1>
            <p className="text-slate-500 text-sm leading-relaxed">
              Kérjük, adja meg az alábbi űrlapon az adatait és válassza ki a kívánt szolgáltatást/szolgáltatásokat.
              Amennyiben kész alaprajzzal rendelkezik, az info@infrahokep.hu -ra küldje el nekünk.
              <br/><span className="text-slate-400 mt-2 block">* A kiemelt mezők kitöltése kötelező!</span>
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">* Ajánlatkérő neve:</label>
                <input type="text" name="name" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#008000] focus:ring-1 focus:ring-[#008000]" required />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">* Telefonszáma:</label>
                <input type="tel" name="phone" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#008000] focus:ring-1 focus:ring-[#008000]" required />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">* E-mail cím:</label>
                <input type="email" name="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#008000] focus:ring-1 focus:ring-[#008000]" required />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">* Kivitelezés helyszíne:</label>
                <input type="text" name="location" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#008000] focus:ring-1 focus:ring-[#008000]" required />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">Szolgáltatások:</label>
                <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  {['Napelemes rendszer', 'Cellulóz hőszigetelés', 'Knaufinsulation hőszigetelés', 'Hőkamerás vizsgálat', 'Elektromos fűtés', 'Hőszivattyús hűtés/fűtés', 'Egyéb'].map((item) => (
                    <label key={item} className="flex items-center space-x-3 cursor-pointer">
                      <input type="checkbox" name="services" value={item} className="form-checkbox h-4 w-4 text-[#008000] rounded border-slate-300 focus:ring-[#008000]" />
                      <span className="text-sm text-slate-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">Megjegyzés:</label>
                <textarea rows={6} name="message" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#008000] focus:ring-1 focus:ring-[#008000] resize-none"></textarea>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <label className="flex items-start space-x-3 cursor-pointer mb-6">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-[#008000] rounded border-slate-300 mt-1 focus:ring-[#008000]" required />
                <span className="text-xs text-slate-600 leading-relaxed">
                  Hozzájárulok az űrlap kitöltése során megadott személyes adataimnak az <button type="button" onClick={() => setActiveTab("adatkezeles")} className="text-[#008000] font-bold underline hover:text-green-700">Adatkezelési tájékoztatóban</button> meghatározott célból és ideig történő kezeléséhez.!
                </span>
              </label>

              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 mb-8">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">* Ellenőrzőkód:</label>
                  <input type="text" className="w-48 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#008000]" required />
                </div>
                <div className="bg-slate-200 h-10 w-24 rounded-lg flex items-center justify-center font-mono text-lg font-bold text-slate-600 tracking-widest relative overflow-hidden">
                  <span className="relative z-10">mV67P</span>
                  <div className="absolute inset-0 bg-white opacity-20 pointer-events-none noise-bg"></div>
                </div>
              </div>

              <div className="flex gap-4">
                <button type="submit" disabled={isSubmitting} className="bg-[#b3a654] text-white px-8 py-3 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-[#a19543] transition-colors shadow-sm disabled:opacity-50">
                  {isSubmitting ? 'Küldés...' : 'Elküld'}
                </button>

                <a href="https://www.facebook.com/infrahokep.hu/?locale=hu_HU" target="_blank" rel="noopener noreferrer" className="bg-[#3b5998] text-white px-6 py-3 rounded-full text-[11px] font-bold flex items-center tracking-widest hover:bg-[#2d4373] transition-colors shadow-sm">
                  <span className="mr-2 border border-white rounded-sm w-4 h-4 flex items-center justify-center font-serif leading-none pb-0.5">f</span>
                  Facebook
                </a>
              </div>
            </div>
          </form>
        </div>

      </div>

      {/* Right Column (4 cols) */}
      <div className="lg:col-span-4 flex flex-col space-y-6">
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center">
            <Mail className="w-5 h-5 mr-3 text-[#008000]" />
            Közvetlen elérhetőségek
          </h3>
          <ul className="space-y-4">
            <li className="flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#008000] mb-1">Általános E-mail</span>
              <a href="mailto:info@infrahokep.hu" className="text-sm font-medium text-slate-700 hover:text-[#008000]">info@infrahokep.hu</a>
            </li>
            <li className="flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#008000] mb-1 flex items-center"><Phone className="w-3 h-3 mr-1"/>Ügyfélszolgálat</span>
              <a href="tel:+36309460075" className="text-sm font-medium text-slate-700">+36 30 9460 075</a>
            </li>
            <li className="flex flex-col border-t border-slate-100 pt-4 mt-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#008000] mb-1 flex items-center"><Calendar className="w-3 h-3 mr-1"/>Nyitvatartás</span>
              <span className="text-sm text-slate-600">Hétfő-Péntek: 08:00-16:00<br/>Bejelentkezés alapján.</span>
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}
