import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { AdminPanel } from './components/AdminPanel';
import { AdminLogin } from './components/admin/AdminLogin';
import { DEFAULT_CONFIG } from './data/defaultConfig';
import { ADMIN_EMAIL, auth } from './firebase';
import type { SiteConfig } from './types';
import { saveCloudSiteConfig, subscribeSiteConfig } from './utils/cloudConfig';
import { loadSiteConfig } from './utils/storage';

export function AdminApp() {
  const [config, setConfig] = useState<SiteConfig>(() => loadSiteConfig());
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [unauthorizedMsg, setUnauthorizedMsg] = useState('');

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser && currentUser.email !== ADMIN_EMAIL) {
        await signOut(auth);
        setUser(null);
        setUnauthorizedMsg('Akun ini tidak memiliki akses admin.');
      } else if (currentUser && !currentUser.emailVerified) {
        await signOut(auth);
        setUser(null);
        setUnauthorizedMsg('Email admin belum terverifikasi.');
      } else {
        setUnauthorizedMsg('');
        setUser(currentUser);
      }
      setAuthReady(true);
    });

    const unsubscribeCloud = subscribeSiteConfig((remoteConfig) => {
      setConfig(remoteConfig);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeCloud();
    };
  }, []);

  useEffect(() => {
    document.title = `Admin • ${config.profile.displayName || 'Warga Sebelah'}`;
  }, [config.profile.displayName]);

  async function handleSave(next: SiteConfig) {
    if (!user?.email) {
      return { ok: false, error: 'Sesi admin berakhir. Silakan login ulang.' };
    }
    const result = await saveCloudSiteConfig(next, user.email);
    if (result.ok) {
      setConfig(structuredClone(next));
    }
    return result;
  }

  function handleReset() {
    return structuredClone(DEFAULT_CONFIG);
  }

  async function handleLogout() {
    await signOut(auth);
    setUser(null);
  }

  function handleViewPublic() {
    window.open('./', '_blank', 'noopener,noreferrer');
  }

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f1ecda] p-4">
        <div className="rounded-[20px] border-[1.5px] border-[#1e1b3a] bg-[#fbf7ea] px-6 py-4 text-[14px] font-bold text-[#1e1b3a]">
          Memeriksa sesi admin...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <AdminLogin
        initialError={unauthorizedMsg}
        onBack={() => {
          window.location.href = './';
        }}
      />
    );
  }

  return (
    <AdminPanel
      savedConfig={config}
      adminEmail={user.email ?? ADMIN_EMAIL}
      onSave={handleSave}
      onReset={handleReset}
      onViewPublic={handleViewPublic}
      onLogout={handleLogout}
    />
  );
}

export default AdminApp;
