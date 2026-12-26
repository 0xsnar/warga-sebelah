import { useState, type FormEvent } from 'react';
import { signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { ADMIN_EMAIL, auth, googleProvider } from '../../firebase';
import { MascotSvg } from '../Artwork';

interface AdminLoginProps {
  initialError?: string;
  onBack: () => void;
}

function mapFirebaseError(err: unknown): string {
  const code =
    typeof err === 'object' && err && 'code' in err
      ? String((err as { code: unknown }).code)
      : '';
  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Login dibatalkan.';
    case 'auth/unauthorized-domain':
      return 'Domain ini belum didaftarkan di Authorized Domains Firebase Auth.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email atau kata sandi tidak cocok.';
    case 'auth/too-many-requests':
      return 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.';
    case 'auth/operation-not-allowed':
      return 'Metode login ini belum diaktifkan di Firebase Auth.';
    default:
      return 'Gagal masuk. Silakan coba lagi.';
  }
}

export function AdminLogin({ initialError = '', onBack }: AdminLoginProps) {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError);

  async function handleGoogleLogin() {
    setError('');
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user.email !== ADMIN_EMAIL) {
        await signOut(auth);
        setError('Akun Google ini tidak memiliki akses admin.');
      }
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setLoading(false);
    }
  }

  async function handleEmailLogin(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email.trim(), password);
      if (result.user.email !== ADMIN_EMAIL || !result.user.emailVerified) {
        await signOut(auth);
        setError('Akun ini tidak memiliki akses admin terverifikasi.');
      }
    } catch (err) {
      setError(mapFirebaseError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f1ecda] p-4">
      <div className="w-full max-w-[390px] rounded-[28px] border-[1.5px] border-[#1e1b3a] bg-[#fbf7ea] p-6 shadow-[0_8px_0_0_#1e1b3a]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#625d73] transition-colors hover:text-[#1e1b3a]"
        >
          <ArrowLeft size={15} />
          <span>Kembali ke halaman</span>
        </button>

        <div className="mt-5 flex flex-col items-center text-center">
          <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full border-2 border-[#1e1b3a] bg-[#ffd86b] p-1">
            <MascotSvg mascot="kucing-putih" />
          </div>
          <h1 className="mt-4 text-[22px] font-extrabold tracking-[-0.02em] text-[#1e1b3a]">
            Admin Warga Sebelah
          </h1>
          <p className="mt-1 text-[13.5px] text-[#625d73]">
            Masuk dengan akun terverifikasi untuk mengelola halaman secara online.
          </p>
        </div>

        {(error || initialError) && (
          <div className="mt-4 rounded-[12px] border border-[#f2c6c6] bg-[#fff5f5] px-3 py-2 text-center text-[12.5px] font-semibold text-[#c93b3b]">
            {error || initialError}
          </div>
        )}

        <div className="mt-6 space-y-3">
          <button
            type="button"
            disabled={loading}
            onClick={handleGoogleLogin}
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[14px] border-[1.5px] border-[#1e1b3a] bg-[#ffd86b] py-2.5 text-[14.5px] font-extrabold text-[#1e1b3a] transition-all hover:-translate-y-0.5 hover:shadow-[0_4px_0_0_#1e1b3a] active:translate-y-0 active:shadow-none disabled:opacity-60"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path
                fill="#1e1b3a"
                d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
              />
            </svg>
            <span>{loading ? 'Memproses...' : 'Masuk dengan Google'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowEmailForm((prev) => !prev)}
            className="w-full cursor-pointer rounded-[12px] py-1.5 text-[12.5px] font-semibold text-[#625d73] hover:text-[#1e1b3a]"
          >
            {showEmailForm ? 'Sembunyikan login email' : 'Atau masuk dengan email & kata sandi'}
          </button>
        </div>

        {showEmailForm && (
          <form onSubmit={handleEmailLogin} className="mt-4 space-y-3 border-t border-[#e4dff2] pt-4">
            <div className="relative">
              <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#625d73]">
                <Mail size={16} />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email admin"
                className="w-full rounded-[14px] border-[1.5px] border-[#1e1b3a] bg-white py-2.5 pl-10 pr-3 text-[14px] font-medium text-[#1e1b3a] outline-none placeholder:text-[#9c96ae]"
              />
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#625d73]">
                <Lock size={16} />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Kata sandi"
                className="w-full rounded-[14px] border-[1.5px] border-[#1e1b3a] bg-white py-2.5 pl-10 pr-10 text-[14px] font-medium text-[#1e1b3a] outline-none placeholder:text-[#9c96ae]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Sembunyikan sandi' : 'Lihat sandi'}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#625d73] hover:text-[#1e1b3a]"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer rounded-[14px] border-[1.5px] border-[#1e1b3a] bg-[#1e1b3a] py-2.5 text-[14px] font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {loading ? 'Memeriksa...' : 'Masuk'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
