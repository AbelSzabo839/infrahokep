export default function TabGaleria() {
  const sections = [
    {
      title: "Caleo Infra padlófűtés referenciák",
      images: [
        "https://infrahokep.hu/thumbs/5/5/8/558a7c4d_I2ltYWdlcyNnYWxsZXJ5I3xnYWxsZXJ5fDI5ODI4fHwwfDcwMnw1NThhN2M0ZC5qcGc=_240x180.jpg",
        "https://infrahokep.hu/thumbs/8/d/4/8d448ebe_I2ltYWdlcyNnYWxsZXJ5I3xnYWxsZXJ5fDI5ODI3fHwwfDcwMnw4ZDQ0OGViZS5qcGc=_240x180.jpg",
        "https://infrahokep.hu/thumbs/0/4/d/04dffe9e_I2ltYWdlcyNnYWxsZXJ5I3xnYWxsZXJ5fDI5ODI2fHwwfDcwMnwwNGRmZmU5ZS5qcGc=_240x180.jpg"
      ],
      labels: ["Vonyarcvashegyi csa...", "Vonyarcvashegyi csa...", "tanusítványok"]
    },
    {
      title: "Cellulóz szigetelés referenciák",
      images: [
        "https://infrahokep.hu/thumbs/6/7/3/673eda7c_I2ltYWdlcyNnYWxsZXJ5I3xnYWxsZXJ5fDI5OTg2fHwwfDcwMnw2NzNlZGE3Yy5qcGc=_240x180.jpg",
        "https://infrahokep.hu/thumbs/3/0/a/30a9c923_I2ltYWdlcyNnYWxsZXJ5I3xnYWxsZXJ5fDI5OTg1fHwwfDcwMnwzMGE5YzkyMy5qcGc=_240x180.jpg",
        "https://infrahokep.hu/thumbs/5/9/9/599d9f8d_I2ltYWdlcyNnYWxsZXJ5I3xnYWxsZXJ5fDI5OTg0fHwwfDcwMnw1OTlkOWY4ZC5qcGc=_240x180.jpg"
      ],
      labels: ["Cserszegtomaji csal...", "Cserszegtomaji csal...", "Cserszegtomaji csal..."]
    },
    {
      title: "Hőkamerás vizsgálat referenciák",
      images: [
        "https://infrahokep.hu/thumbs/1/b/7/1b7880f0_I2ltYWdlcyNnYWxsZXJ5I3xnYWxsZXJ5fDI5ODc2fHwwfDcwMnwxYjc4ODBmMC5qcGc=_240x180.jpg",
        "https://infrahokep.hu/thumbs/d/5/d/d5d16739_I2ltYWdlcyNnYWxsZXJ5I3xnYWxsZXJ5fDI5ODc1fHwwfDcwMnxkNWQxNjczOS5qcGc=_240x180.jpg",
        "https://infrahokep.hu/thumbs/e/c/8/ec87f24b_I2ltYWdlcyNnYWxsZXJ5I3xnYWxsZXJ5fDI5ODc0fHwwfDcwMnxlYzg3ZjI0Yi5qcGc=_240x180.jpg"
      ],
      labels: ["Családi ház Keszt...", "Családi ház Keszt...", "Családi ház Keszt..."]
    },
    {
      title: "Bemutatóterem",
      images: [
        "https://infrahokep.hu/thumbs/5/b/3/5b39706d_I2ltYWdlcyNnYWxsZXJ5I3xnYWxsZXJ5fDQ1NTkxMXx8MHw3MDJ8NWIzOTcwNmQuanBn_240x180.jpg",
        "https://infrahokep.hu/thumbs/4/d/3/4d353d0a_I2ltYWdlcyNnYWxsZXJ5I3xnYWxsZXJ5fDM3Mzk1fHwwfDcwMnw0ZDM1M2QwYS5qcGc=_240x180.jpg"
      ],
      labels: ["Bemutatóterem", "Bemutatóterem"]
    }
  ];

  return (
    <article className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm relative z-10 w-full mb-8">
      <h1 className="text-3xl font-light text-slate-900 mb-8 border-b border-slate-100 pb-4">
         <span className="font-bold text-[#008000]">Galéria</span>
      </h1>
      
      <div className="space-y-12">
        {sections.map((section, sIdx) => (
          <div key={sIdx}>
            <h2 className="text-lg font-bold text-[#b3a654] mb-6 border-b border-slate-100 pb-2">
              {section.title}
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {section.images.map((src, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="rounded-xl overflow-hidden aspect-[4/3] bg-slate-100 border border-slate-200 shadow-sm mb-3">
                    <img src={src} alt={section.labels[idx]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <p className="text-xs font-bold text-[#b3a654] text-center w-full truncate">
                    {section.labels[idx]}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="mt-4">
              <button className="text-xs font-bold text-slate-400 hover:text-[#008000] italic transition-colors">
                További képek a(z) "{section.title}" kategóriában »
              </button>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
