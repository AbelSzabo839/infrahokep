import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";
import Content from "./Content";
import TabNapelem from "./TabNapelem";
import TabCelluloz from "./TabCelluloz";
import TabHokamera from "./TabHokamera";
import TabAjanlatkeres from "./TabAjanlatkeres";
import TabLetoltheto from "./TabLetoltheto";
import TabAktualisAjanlat from "./TabAktualisAjanlat";
import TabPalyazatok from "./TabPalyazatok";
import TabAdatkezeles from "./TabAdatkezeles";
import TabImpresszum from "./TabImpresszum";
import TabElerhetosegek from "./TabElerhetosegek";
import TabGaleria from "./TabGaleria";
import TabGyik from "./TabGyik";
import TabHirek from "./TabHirek";
import TabBemutatkozas from "./TabBemutatkozas";
import Slider from "./Slider";

export default function Layout() {
  const [activeTab, setActiveTab] = useState("bemutatkozas");

  return (
    <div className="flex flex-col h-screen bg-[#F8F9FA] font-sans text-slate-800 overflow-hidden">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Container for Sidebar and Main Content */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Sidebar */}
        <aside className="w-72 bg-slate-50 border-r border-slate-200 flex-shrink-0 overflow-y-auto hidden lg:block z-10">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        </aside>

        {/* Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full z-10 bg-[#F8F9FA]">
          <div className="max-w-6xl mx-auto flex flex-col h-full items-center">
            
            <Slider />

            <div className="flex-1 w-full">
              {activeTab === "knauf" && <Content />}
              {activeTab === "napelem" && <TabNapelem />}
              {activeTab === "celluloz" && <TabCelluloz />}
              {activeTab === "hokamera" && <TabHokamera />}
              {activeTab === "ajanlatkeres" && <TabAjanlatkeres setActiveTab={setActiveTab} />}
              {activeTab === "letoltheto" && <TabLetoltheto />}
              {activeTab === "aktualis" && <TabAktualisAjanlat />}
              {activeTab === "palyazatok" && <TabPalyazatok />}
              {activeTab === "adatkezeles" && <TabAdatkezeles />}
              {activeTab === "impresszum" && <TabImpresszum />}
              {activeTab === "elerhetosegek" && <TabElerhetosegek />}
              {activeTab === "galeria" && <TabGaleria />}
              {activeTab === "gyik" && <TabGyik />}
              {activeTab === "hirek" && <TabHirek />}
              {activeTab === "bemutatkozas" && <TabBemutatkozas />}
            </div>
          </div>
        </main>
      </div>

      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
