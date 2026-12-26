import { useEffect, useState } from 'react';
import { PublicPage } from './components/PublicPage';
import type { SiteConfig } from './types';
import { getStorageKey, loadSiteConfig } from './utils/storage';

export function App() {
  const [config, setConfig] = useState<SiteConfig>(() => loadSiteConfig());

  useEffect(() => {
    function handleStorage(e: StorageEvent) {
      if (e.key === getStorageKey()) {
        setConfig(loadSiteConfig());
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    document.title = `${config.profile.displayName || 'Warga Sebelah'} • Toko & Tautan Pribadi`;
  }, [config.profile.displayName]);

  return <PublicPage config={config} />;
}

export default App;
