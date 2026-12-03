import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const noticeKey = 'cuidado-em-casa-cookie-notice-v1';
const openPreferencesEvent = 'cuidado-em-casa:open-cookie-notice';

export function CookieNotice() {
  const [isVisible, setIsVisible] = useState(() => {
    try {
      return window.localStorage.getItem(noticeKey) !== 'seen';
    } catch (error) {
      console.error('Não foi possível ler a preferência de cookies:', error);
      return true;
    }
  });

  useEffect(() => {
    const showNotice = () => setIsVisible(true);
    window.addEventListener(openPreferencesEvent, showNotice);
    return () => window.removeEventListener(openPreferencesEvent, showNotice);
  }, []);

  const dismissNotice = () => {
    try {
      window.localStorage.setItem(noticeKey, 'seen');
    } catch (error) {
      console.error('Não foi possível guardar a preferência de cookies:', error);
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Aviso sobre cookies"
      className="fixed inset-x-4 bottom-4 z-[120] mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:inset-x-6 sm:p-6"
      role="dialog"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <h2 className="font-bold text-slate-900">Cookies e armazenamento local</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            A análise do código atual não identificou ferramentas de publicidade ou análise estatística.
            Guardamos apenas esta preferência no seu navegador. Os serviços externos que abrir
            poderão utilizar tecnologias próprias.
          </p>
          <Link className="text-sm font-semibold text-blue-700 underline" to="/cookies">
            Consultar a política de cookies
          </Link>
        </div>
        <button
          className="min-h-11 shrink-0 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          onClick={dismissNotice}
          type="button"
        >
          Compreendi
        </button>
      </div>
    </aside>
  );
}
