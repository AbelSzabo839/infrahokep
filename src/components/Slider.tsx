import { useState, useEffect } from "react";

const images = [
  "https://infrahokep.hu/images/microsites/960x320/355af9bc.jpg",
  "https://infrahokep.hu/images/microsites/960x320/65e6695d17db6b65df885429d0afe494.jpg",
  "https://infrahokep.hu/images/microsites/960x320/c7df0ae06d4627d161a58fe41122adb0.jpg"
];

export default function Slider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-900 rounded-3xl h-[320px] mb-8 relative overflow-hidden border border-slate-200 shadow-sm shrink-0 w-full max-w-[960px] mx-auto hidden md:block">
      {images.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img src={src} alt={`Slide ${index + 1}`} className="w-full h-full object-cover" />
        </div>
      ))}
      
      {/* Navigation dots */}
      <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              index === currentIndex ? "bg-white scale-125 shadow-[0_0_8px_rgba(255,255,255,0.8)]" : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
