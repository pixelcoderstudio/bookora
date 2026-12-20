import React, { useEffect, useState } from 'react';
import { Timer } from 'lucide-react';

const KEY = 'bookora_offer_end_v1';
const WINDOW_MS = 3 * 24 * 60 * 60 * 1000;

const getEnd = (): number => {
  try {
    const stored = Number(localStorage.getItem(KEY));
    if (stored && stored > Date.now()) return stored;
    const end = Date.now() + WINDOW_MS;
    localStorage.setItem(KEY, String(end));
    return end;
  } catch {
    return Date.now() + WINDOW_MS;
  }
};

export const OfferCountdown: React.FC = () => {
  const [end] = useState(getEnd);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, end - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);

  const units = [
    { label: 'Days', v: d },
    { label: 'Hours', v: h },
    { label: 'Min', v: m },
    { label: 'Sec', v: s },
  ];

  return (
    <div className="mt-6 flex items-center gap-4">
      <span className="flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
        <Timer className="h-3.5 w-3.5" />
        Offer ends in
      </span>
      <div className="flex gap-2">
        {units.map((u) => (
          <div key={u.label} className="flex min-w-[52px] flex-col items-center rounded-xl bg-[#24211F]/25 px-2.5 py-2 backdrop-blur-xs">
            <span className="font-serif text-xl font-bold tabular-nums text-white">
              {String(u.v).padStart(2, '0')}
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.12em] text-white/70">{u.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
