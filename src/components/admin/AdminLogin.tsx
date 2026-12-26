import { useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';
import { getAdminPassword } from '../../utils/storage';
import { MascotSvg } from '../Artwork';

interface AdminLoginProps {
  onSuccess: () => void;
  onBack: () => void;
}

export function AdminLogin({ onSuccess, onBack }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const expected = getAdminPassword();
    if (password === expected) {
      setError('');
      onSuccess();
    } else {
      setError('Kata sandi salah. Silakan coba lagi.');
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
            Masuk untuk mengubah banner, profil, produk digital, dan tautan.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-[13px] font-bold text-[#1e1b3a]"
            >
              Kata sandi admin
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#625d73]">
                <Lock size={16} />
              </div>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Masukkan kata sandi"
                autoFocus
                className="w-full rounded-[14px] border-[1.5px] border-[#1e1b3a] bg-white py-2.5 pl-10 pr-10 text-[14px] font-medium text-[#1e1b3a] outline-none placeholder:text-[#9c96ae] focus:ring-2 focus:ring-[#6b53d6]/30"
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
            {error && (
              <p className="mt-1.5 text-[12.5px] font-semibold text-[#d64545]">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-[14px] border-[1.5px] border-[#1e1b3a] bg-[#ffd86b] py-2.5 text-[14.5px] font-extrabold text-[#1e1b3a] transition-all hover:-translate-y-0.5 hover:shadow-[0_4px_0_0_#1e1b3a] active:translate-y-0 active:shadow-none"
          >
            Masuk ke Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
