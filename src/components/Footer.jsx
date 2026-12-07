import { site, hours } from '../data/site.js';

export default function Footer() {
  const hoursSummary = hours
    .map((entry) => `${entry.day}: ${entry.open}–${entry.close}`)
    .join(' · ');

  return (
    <footer className="bg-stone-900 text-stone-200 py-8">
      <div className="max-w-5xl mx-auto px-4 text-center space-y-2">
        <p className="text-lg font-semibold">{site.name}</p>
        <p className="text-sm text-stone-400">{site.tagline}</p>
        <p className="text-xs text-stone-500">{hoursSummary}</p>
      </div>
    </footer>
  );
}
