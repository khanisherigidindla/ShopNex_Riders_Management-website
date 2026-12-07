import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { router } from './router';
import { Toaster } from 'sonner';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </LanguageProvider>
  );
};

export default App;
