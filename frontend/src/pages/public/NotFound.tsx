import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="w-full min-h-[60vh] flex items-center justify-center py-20 px-4 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-brand-soft text-brand font-heading font-extrabold text-4xl flex items-center justify-center mx-auto shadow-soft">
          404
        </div>
        <div className="space-y-2">
          <h1 className="font-heading font-extrabold text-3xl text-ink">Page Not Found</h1>
          <p className="text-sm text-ink-muted">
            The page you are looking for doesn't exist or has been relocated.
          </p>
        </div>
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-pill bg-brand hover:bg-brand-hover text-white font-bold text-sm shadow-soft transition-all hover:scale-105 active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
