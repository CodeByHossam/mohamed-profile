import { Download } from 'lucide-react';

const styles = {
  primary:
    'bg-teal-400 text-slate-950 hover:bg-teal-300 shadow-lg shadow-teal-950/20',
  secondary:
    'border border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm',
};

export default function DownloadButton({ href, label, variant = 'primary', icon: Icon = Download }) {
  return (
    <a
      href={href}
      download
      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 print:hidden ${styles[variant]}`}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
