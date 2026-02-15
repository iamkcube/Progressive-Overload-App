'use client';

import { useEffect, useState } from 'react';

export function PWAInstaller() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => console.log('SW registered:', registration))
        .catch((error) => console.log('SW registration failed:', error));
    }

    // Handle install prompt
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setShowInstallPrompt(false);
      setDeferredPrompt(null);
    }
  };

  if (!showInstallPrompt) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-4 rounded-2xl shadow-2xl animate-slide-up z-40">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-bold text-lg mb-1">Install App</h3>
          <p className="text-sm text-blue-50">
            Add to home screen for quick access and offline use
          </p>
        </div>
        <button
          onClick={() => setShowInstallPrompt(false)}
          className="text-white hover:text-blue-100 transition-colors"
        >
          ✕
        </button>
      </div>
      <button
        onClick={handleInstall}
        className="w-full bg-white text-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
      >
        Install Now
      </button>
    </div>
  );
}
