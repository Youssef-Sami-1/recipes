import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import logo from '../assets/Cooking-Recipe-PNG-Images.png';

function Sidebar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  
  // Derive brand color from the logo and set CSS variable
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = logo;
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const w = 64;
        const h = 64;
        canvas.width = w;
        canvas.height = h;
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        let r = 0, g = 0, b = 0, count = 0;
        for (let i = 0; i < data.length; i += 4) {
          const rr = data[i];
          const gg = data[i + 1];
          const bb = data[i + 2];
          const alpha = data[i + 3];
          // Skip near-white and transparent pixels
          const isNearWhite = rr > 240 && gg > 240 && bb > 240;
          if (alpha > 10 && !isNearWhite) {
            r += rr; g += gg; b += bb; count++;
          }
        }
        if (count > 0) {
          r = Math.round(r / count);
          g = Math.round(g / count);
          b = Math.round(b / count);
          const brand = `rgb(${r}, ${g}, ${b})`;
          document.documentElement.style.setProperty('--brand', brand);
        }
      } catch (e) {
        // Fallback is already defined in CSS
        console.warn('Could not compute brand color from logo:', e);
      }
    };
  }, []);

  const handleAllMeals = () => {
    // Navigate with a changing query param to trigger Home reload
    navigate(`/?all=1&ts=${Date.now()}`);
    setOpen(false);
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden sticky top-0 z-40 bg-slate-700 text-white flex items-center justify-between px-4 h-12 shadow">
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="p-2 rounded hover:bg-slate-600"
        >
          ☰
        </button>
        <Link to="/" className="flex items-center" onClick={() => setOpen(false)}>
          <img src={logo} alt="Recipe Logo" className="w-12 h-12 object-contain" />
        </Link>
        <div className="w-8" />
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-40 bg-slate-700 min-h-screen flex-col">
        {/* Logo */}
        <div className="p-4">
          <Link to="/" className="block">
            <img src={logo} alt="Recipe Logo" className="w-full h-auto object-contain" />
          </Link>
        </div>
        {/* All Meals Button */}
        <div className="px-4 mt-4">
          <button
            onClick={handleAllMeals}
            className="w-full bg-[var(--brand)] text-white py-2 px-4 rounded-md font-medium hover:opacity-90 transition-colors"
          >
            All Meals
          </button>
        </div>
      </div>

      {/* Mobile Drawer Sidebar */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <div className="relative bg-slate-700 w-64 h-full shadow-xl p-4">
            <div className="flex items-center justify-between mb-6">
              <Link to="/" className="block" onClick={() => setOpen(false)}>
                <img src={logo} alt="Recipe Logo" className="w-full h-auto object-contain" />
              </Link>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-white text-2xl leading-none"
              >
                ×
              </button>
            </div>

            <button
              onClick={handleAllMeals}
              className="w-full bg-[var(--brand)] text-white py-2 px-4 rounded-md font-medium hover:opacity-90 transition-colors"
            >
              All Meals
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
