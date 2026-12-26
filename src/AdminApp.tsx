import { useEffect, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { AdminLogin } from './components/admin/AdminLogin';
import type { SiteConfig } from './types';
import {
  getStorageKey,
  isAdminAuthenticated,
  loadSiteConfig,
  resetSiteConfig,
  saveSiteConfig,
  setAdminAuthenticated,
} from './utils/storage';

export function AdminApp() {
  const [config, setConfig] = useState<SiteConfig>(() => loadSiteConfig());
  const [authed, setAuthed] = useState<boolean>(() => isAdminAuthenticated());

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
    document.title = `Admin • ${config.profile.displayName || 'Warga Sebelah'}`;
  }, [config.profile.displayName]);

  function handleSave(next: SiteConfig) {
    const result = saveSiteConfig(next);
    if (result.ok) {
      setConfig(structuredClone(next));
    }
    return result;
  }

  function handleReset() {
    const fresh = resetSiteConfig();
    setConfig(fresh);
    return fresh;
  }

  function handleLoginSuccess() {
    setAdminAuthenticated(true);
    setAuthed(true);
  }

  function handleLogout() {
    setAdminAuthenticated(false);
    setAuthed(false);
  }

  function handleViewPublic() {
    window.open('/', '_blank', 'noopener,noreferrer');
  }

  if (!authed) {
    return (
      <AdminLogin
        onSuccess={handleLoginSuccess}
        onBack={() => {
          window.location.href = '/';
        }}
      />
    );
  }

  return (
    <AdminPanel
      savedConfig={config}
      onSave={handleSave}
      onReset={handleReset}
      onViewPublic={handleViewPublic}
      onLogout={handleLogout}
    />
  );
}

export default AdminApp;
