import { useState, type FormEvent } from 'react';
import { useAuthStore } from '@/store/authStore';
import logo from '@/assets/images/logo.png';

export default function LoginPage() {
  const { login, error: apiError, loading } = useAuthStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({ username: false, password: false });

  const usernameError = touched.username && !username.trim() ? 'Введите логин' : '';
  const passwordError = touched.password && !password.trim() ? 'Введите пароль' : '';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched({ username: true, password: true });
    if (!username.trim() || !password.trim()) return;
    try {
      await login(username.trim(), password, remember);
    } catch {
      /* error stored in store */
    }
  }

  return (
    <div className="min-h-screen bg-[#F0F0F0] flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl shadow-[0_4px_40px_rgba(0,0,0,0.06)] w-full max-w-[450px] px-12 py-12"
      >
        {/* Logo */}
        <div className="mx-auto mb-6 w-13 h-13 overflow-hidden ">
         <div className="w-13 h-13 rounded-full bg-gray-100 grid place-items-center overflow-hidden">
            <img
              src={logo}
              alt="Logo"
              className="w-8 h-8 object-contain"
            />
          </div>
        </div>

        <h1 className="text-[28px] font-bold text-gray-900 text-center mb-1">
          Добро пожаловать!
        </h1>
        <p className="text-sm text-gray-400 text-center mb-8">
          Пожалуйста, авторизуйтесь
        </p>

        {/* Login field */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-800 mb-1.5">Логин</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, username: true }))}
              placeholder="Введите логин"
              className={`w-full pl-10 pr-10 py-3 rounded-xl border text-sm outline-none transition-colors ${
                usernameError || apiError
                  ? 'border-red-400 focus:border-red-500'
                  : 'border-gray-200 focus:border-primary'
              }`}
            />
            {username && (
              <button
                type="button"
                onClick={() => setUsername('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>
          {usernameError && <p className="text-xs text-red-500 mt-1">{usernameError}</p>}
        </div>

        {/* Password field */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-800 mb-1.5">Пароль</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              placeholder="Введите пароль"
              className={`w-full pl-10 pr-10 py-3 rounded-xl border text-sm outline-none transition-colors ${
                passwordError || apiError
                  ? 'border-red-400 focus:border-red-500'
                  : 'border-gray-200 focus:border-primary'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              )}
            </button>
          </div>
          {passwordError && <p className="text-xs text-red-500 mt-1">{passwordError}</p>}
        </div>

        {/* API error */}
        {apiError && (
          <p className="text-xs text-red-500 mb-4 text-center">{apiError}</p>
        )}

        {/* Remember me */}
        <label className="flex items-center gap-2 mb-6 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="w-4 h-4 rounded border-gray-300 accent-primary"
          />
          <span className="text-sm text-gray-400">Запомнить данные</span>
        </label>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-60"
        >
          {loading ? 'Вход...' : 'Войти'}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">или</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Register link */}
        <p className="text-m text-center text-gray-500">
          Нет аккаунта?{' '}
          <button type="button" className="text-primary underline font-semibold underline-offset-2 cursor-pointer">
            Создать
          </button>
        </p>
      </form>
    </div>
  );
}
