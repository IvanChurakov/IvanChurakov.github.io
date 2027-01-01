import { useState } from 'react';
import type { Dict } from '../i18n';

export default function FieldDemo({ t }: { t: Dict['pcf']['field'] }) {
  const [value, setValue] = useState(70);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="grid content-start gap-2 rounded-lg border border-line p-4">
        <span className="font-semibold">{t.before}</span>
        <span className="text-muted">{t.label}</span>
        <input type="number" min={0} max={100} value={value} onChange={(e) => setValue(Math.max(0, Math.min(100, Number(e.target.value))))} className="rounded border border-line bg-paper px-3 py-2" />
      </label>
      <label className="grid content-start gap-2 rounded-lg border border-line p-4">
        <span className="font-semibold">{t.after}</span>
        <span className="flex justify-between text-muted"><span>{t.label}</span><output className="text-2xl font-bold text-accent">{value}%</output></span>
        <input type="range" min={0} max={100} step={5} value={value} onChange={(e) => setValue(Number(e.target.value))} className="h-8 w-full accent-[var(--accent)]" />
      </label>
    </div>
  );
}
