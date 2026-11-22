import { useState, useEffect } from 'react';
import { BestsellersBookShowcase } from "@designcodeio/threeui";
import "@designcodeio/threeui/style.css";

interface SceneProps {
  onExplore?: () => void;
}

export function Scene({ onExplore: _onExplore }: SceneProps) {
  const [hasError, setHasError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check if user prefers reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  if (hasError || prefersReducedMotion) {
    // Accessible, high-performance static fallback for slow connections or reduced-motion preferences
    return (
      <div 
        className="shader-frame flex flex-col items-center justify-center p-8 text-center"
        style={{
          background: 'radial-gradient(ellipse at center, #261f19 0%, #120f0d 100%)',
        }}
        role="region"
        aria-label="Family Memory Vault static showcase"
      >
        <div className="max-w-md space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c3a47b]/10 border border-[#c3a47b]/30 text-[#c3a47b] text-xs font-sans-ui tracking-widest uppercase">
            Family Memory Showcase
          </div>
          <h3 className="text-3xl font-serif text-[#f7f4ee]">
            Moments That Heal & Comfort
          </h3>
          <p className="text-sm font-serif text-[#c7beaf] leading-relaxed">
            Every time Maa or Papa takes their medicine, a cherished family memory unlocks — recorded in your voice and accompanied by your family photographs.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-4">
            <div className="p-3 rounded-lg bg-[#1c1815] border border-[#c3a47b]/20">
              <span className="block text-xl mb-1">☕</span>
              <p className="text-xs text-[#c3a47b] font-medium">Morning Chai</p>
              <p className="text-[10px] text-stone-400">Priya's Voice</p>
            </div>
            <div className="p-3 rounded-lg bg-[#1c1815] border border-[#c3a47b]/20">
              <span className="block text-xl mb-1">🌿</span>
              <p className="text-xs text-[#c3a47b] font-medium">Rose Garden</p>
              <p className="text-[10px] text-stone-400">Kannada Voice</p>
            </div>
            <div className="p-3 rounded-lg bg-[#1c1815] border border-[#c3a47b]/20">
              <span className="block text-xl mb-1">🪔</span>
              <p className="text-xs text-[#c3a47b] font-medium">Diwali Diyas</p>
              <p className="text-[10px] text-stone-400">Kabir's Video</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shader-frame relative group">
      {/* Loading overlay while iframe and WebGL initializes */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#14110f]/90 transition-opacity duration-500">
          <div className="w-8 h-8 border-2 border-[#c3a47b] border-t-transparent rounded-full animate-spin mb-3"></div>
          <p className="text-xs text-[#c3a47b] font-sans-ui tracking-widest uppercase">Loading 3D Memory Showcase...</p>
        </div>
      )}

      {/* 3D Showcase component from @designcodeio/threeui */}
      <div 
        className="w-full h-full"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
      >
        <BestsellersBookShowcase
          headingFont="iowan-old-style"
          bodyFont="iowan-old-style"
          headingWeight="500"
          bodyWeight="400"
          primaryColor="#c3a47b"
          headingSize={325}
          bodySize={17}
          headingLetterSpacing={-0.085}
        />
      </div>

      {/* Elegant overlay caption */}
      <div className="absolute bottom-4 left-6 right-6 pointer-events-none flex items-center justify-between z-20">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#120f0d]/80 backdrop-blur-md border border-[#c3a47b]/30 text-[#f7f4ee] text-xs font-serif">
          <span className="w-2 h-2 rounded-full bg-[#c3a47b] animate-pulse"></span>
          Interactive 3D Memory Showcase · Click or hover covers to explore
        </span>
        <span className="hidden sm:inline-block text-[11px] text-[#c7beaf]/80 font-sans-ui">
          Smaran Ambient Engine
        </span>
      </div>
    </div>
  );
}
