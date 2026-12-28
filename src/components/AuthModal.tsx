import { useEffect } from 'react';
import { Check, Loader2, ShieldCheck, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { BRAND_ASSETS, STUDIO_NAME } from '../data/films';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function GoogleMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={`${className} shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

const STUDIO_PERKS = [
  'Publish original films & manage drafts in My Films',
  'Pitch partner windows (Azam TV, Prime Video, DStv & more)',
  'Track 70/30 revenue splits & save private wire payout details',
];

export function AuthModal({ open, onClose, onSuccess }: AuthModalProps) {
  const { signingIn, authError, clearAuthError, signInWithGoogle } = useAuth();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleGoogleContinue = async () => {
    clearAuthError();
    const ok = await signInWithGoogle();
    if (ok) {
      onClose();
      onSuccess();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-card relative w-full max-w-md overflow-hidden rounded-[6px] border border-white/14 bg-[#121215]/95 p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="brand-accent-bar absolute top-0 right-0 left-0 h-[2px]"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign in dialog"
          className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-white/10 text-[#9A9AA2] transition-colors hover:border-white/25 hover:text-[#F4F4F5]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5">
          <img
            src={BRAND_ASSETS.iconUrl}
            alt={STUDIO_NAME}
            className="h-8 w-8 object-contain"
          />
          <span className="text-sm font-semibold tracking-tight text-[#F4F4F5]">
            {STUDIO_NAME}
          </span>
        </div>

        <h2
          id="auth-modal-title"
          className="font-display mt-5 text-3xl font-medium leading-tight text-[#F4F4F5]"
        >
          Sign in to your Creator Studio
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#9A9AA2]">
          Use your Google account to register as a new filmmaker or return to your
          studio dashboard. You&apos;ll be redirected to{' '}
          <span className="text-[#F4F4F5]">/studio</span> right after login.
        </p>

        <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-xs text-[#C4C4CC]">
          {STUDIO_PERKS.map((perk) => (
            <li key={perk} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5B869]" />
              <span>{perk}</span>
            </li>
          ))}
        </ul>

        {authError && (
          <div
            role="alert"
            className="mt-5 rounded-[3px] border border-[#E11D74]/40 bg-[#E11D74]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#F4F4F5]"
          >
            {authError}
          </div>
        )}

        <button
          type="button"
          disabled={signingIn}
          onClick={() => void handleGoogleContinue()}
          className="mt-6 flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-[4px] bg-white px-5 py-2.5 text-sm font-semibold text-[#111113] transition-colors hover:bg-[#F4F4F5] disabled:opacity-65"
        >
          {signingIn ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Connecting to Google...
            </>
          ) : (
            <>
              <GoogleMark />
              Continue with Google
            </>
          )}
        </button>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#6E6E77]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#E5B869]" />
          Protected sign-in · Session stays active across reloads
        </p>
      </div>
    </div>
  );
}
