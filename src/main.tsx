import {createRoot} from 'react-dom/client';
import './index.css';

function MaintenancePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center shadow-sm">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          This website is temporarily unavailable.
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Please check back later.
        </p>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<MaintenancePage />);
