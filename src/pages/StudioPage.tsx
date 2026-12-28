import { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { Loader2, Lock, LogOut, ShieldCheck } from 'lucide-react';
import { GoogleMark } from '../components/AuthModal';
import {
  EarningsPayoutsView,
  type PayoutHistoryRow,
} from '../components/studio/EarningsPayoutsView';
import { MyFilmsView } from '../components/studio/MyFilmsView';
import {
  PublishFilmView,
  type PublishPayload,
} from '../components/studio/PublishFilmView';
import { useAuth } from '../contexts/AuthContext';
import { BRAND_ASSETS, STUDIO_NAME } from '../data/films';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { FirestoreSubmission, WireTransferDetails } from '../types/film';

type StudioScreen = 'films' | 'publish' | 'earnings';

interface StudioPageProps {
  onOpenAuthModal?: () => void;
}

const EMPTY_WIRE: WireTransferDetails = {
  accountHolder: '',
  bankName: '',
  bankCountry: 'Tanzania',
  accountNumber: '',
  swiftCode: '',
  routingCode: '',
  currency: 'USD',
  bankAddress: '',
};

export function StudioPage({ onOpenAuthModal }: StudioPageProps) {
  const {
    user,
    creatorProfile,
    authReady,
    signingIn,
    authError,
    signInWithGoogle,
    signOutUser,
  } = useAuth();

  const [activeScreen, setActiveScreen] = useState<StudioScreen>('films');
  const [wireDetails, setWireDetails] = useState<WireTransferDetails>(EMPTY_WIRE);
  const [wireSaved, setWireSaved] = useState(false);
  const [savingWire, setSavingWire] = useState(false);
  const [savingFilm, setSavingFilm] = useState(false);
  const [requestingPayout, setRequestingPayout] = useState(false);
  const [payoutRequests, setPayoutRequests] = useState<PayoutHistoryRow[]>([]);
  const [submissions, setSubmissions] = useState<FirestoreSubmission[]>([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);
  const [deletingDraftId, setDeletingDraftId] = useState<string | null>(null);

  // Load owner-private wire details, payout requests, and film submissions once signed in
  useEffect(() => {
    if (!authReady || !user) {
      setWireDetails(EMPTY_WIRE);
      setWireSaved(false);
      setPayoutRequests([]);
      setSubmissions([]);
      return;
    }

    let cancelled = false;
    const uid = user.uid;

    const loadCreatorData = async () => {
      setLoadingSubmissions(true);

      // 1. Private wire transfer record
      const wirePath = `studios/${uid}/private/wireTransfer`;
      try {
        const snap = await getDoc(doc(db, 'studios', uid, 'private', 'wireTransfer'));
        if (!cancelled && snap.exists()) {
          const data = snap.data();
          setWireDetails({
            accountHolder: String(data.accountHolder || ''),
            bankName: String(data.bankName || ''),
            bankCountry: String(data.bankCountry || 'Tanzania'),
            accountNumber: String(data.accountNumber || ''),
            swiftCode: String(data.swiftCode || ''),
            routingCode: String(data.routingCode || ''),
            currency: (data.currency as WireTransferDetails['currency']) || 'USD',
            bankAddress: String(data.branch || ''),
          });
          setWireSaved(true);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, wirePath);
      }

      // 2. Owner payout requests (bounded with limit)
      const payoutPath = 'payoutRequests';
      try {
        const q = query(
          collection(db, payoutPath),
          where('ownerId', '==', uid),
          limit(50)
        );
        const snap = await getDocs(q);
        if (!cancelled) {
          const rows: PayoutHistoryRow[] = snap.docs.map((d) => {
            const data = d.data();
            const created = data.createdAt?.toDate?.();
            return {
              id: d.id,
              date: created
                ? created.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })
                : 'Today',
              reference: String(data.reference || d.id.slice(0, 8)),
              type: `Wire Transfer (${String(data.destinationBank || 'Bank')})`,
              amountUsd: Number(data.amountUsd || 0),
              status:
                data.status === 'completed'
                  ? 'Completed'
                  : data.status === 'processing'
                  ? 'Processing'
                  : 'Requested',
            };
          });
          setPayoutRequests(rows);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, payoutPath);
      }

      // 3. Owner film submissions
      const subPath = 'submissions';
      try {
        const q = query(
          collection(db, subPath),
          where('ownerId', '==', uid),
          limit(50)
        );
        const snap = await getDocs(q);
        if (!cancelled) {
          const items: FirestoreSubmission[] = snap.docs.map((d) => {
            const data = d.data();
            const created = data.createdAt?.toDate?.();
            return {
              id: d.id,
              ownerId: String(data.ownerId || uid),
              title: String(data.title || 'Untitled Film'),
              director: String(data.director || ''),
              cast: data.cast ? String(data.cast) : undefined,
              genre: String(data.genre || ''),
              language: String(data.language || ''),
              country: data.country ? String(data.country) : undefined,
              year: Number(data.year || 2026),
              runtimeMinutes: Number(data.runtimeMinutes || 90),
              synopsis: String(data.synopsis || ''),
              rentalPriceUsd: Number(data.rentalPriceUsd || 2.99),
              buyPriceUsd: Number(data.buyPriceUsd || 7.99),
              rentalPriceTzs: data.rentalPriceTzs ? Number(data.rentalPriceTzs) : undefined,
              buyPriceTzs: data.buyPriceTzs ? Number(data.buyPriceTzs) : undefined,
              creatorSharePct: Number(data.creatorSharePct || 70),
              posterFileName: data.posterFileName ? String(data.posterFileName) : undefined,
              keyArtFileName: data.keyArtFileName ? String(data.keyArtFileName) : undefined,
              masterFileName: data.masterFileName ? String(data.masterFileName) : undefined,
              subtitleFileName: data.subtitleFileName
                ? String(data.subtitleFileName)
                : undefined,
              trailerUrl: data.trailerUrl ? String(data.trailerUrl) : undefined,
              syndicationPlatforms: Array.isArray(data.syndicationPlatforms)
                ? data.syndicationPlatforms.map(String)
                : [],
              rightsConfirmed: Boolean(data.rightsConfirmed),
              status: data.status === 'in_review' ? 'in_review' : 'draft',
              createdAtLabel: created
                ? created.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })
                : 'Today',
            };
          });
          setSubmissions(items);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, subPath);
      } finally {
        if (!cancelled) setLoadingSubmissions(false);
      }
    };

    void loadCreatorData().catch((err) => {
      console.error('Creator data load error:', err);
      if (!cancelled) setLoadingSubmissions(false);
    });

    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  const handleSaveWire = async (details: WireTransferDetails) => {
    if (!user) {
      onOpenAuthModal?.();
      return;
    }
    setSavingWire(true);
    const path = `studios/${user.uid}/private/wireTransfer`;
    try {
      const ref = doc(db, 'studios', user.uid, 'private', 'wireTransfer');
      const payload: Record<string, unknown> = {
        ownerId: user.uid,
        accountHolder: details.accountHolder.trim().slice(0, 160),
        bankName: details.bankName.trim().slice(0, 160),
        bankCountry: details.bankCountry.trim().slice(0, 100),
        accountNumber: details.accountNumber.trim().slice(0, 64),
        swiftCode: details.swiftCode.trim().toUpperCase().slice(0, 11),
        routingCode: (details.routingCode || '').trim().slice(0, 40),
        branch: (details.bankAddress || '').trim().slice(0, 200),
        currency: details.currency,
        updatedAt: serverTimestamp(),
      };
      if (!wireSaved) {
        payload.verified = false;
      }
      await setDoc(ref, payload, { merge: wireSaved });
      setWireDetails(details);
      setWireSaved(true);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    } finally {
      setSavingWire(false);
    }
  };

  const handleSubmitFilm = async (payload: PublishPayload) => {
    if (!user) {
      onOpenAuthModal?.();
      return;
    }
    setSavingFilm(true);
    const path = 'submissions';
    try {
      const docData: Record<string, unknown> = {
        ownerId: user.uid,
        title: payload.title,
        director: payload.director,
        cast: payload.cast,
        genre: payload.genre,
        language: payload.language,
        country: payload.country,
        year: payload.year,
        runtimeMinutes: payload.runtimeMinutes,
        synopsis: payload.synopsis,
        rentalPriceUsd: payload.rentalPriceUsd,
        buyPriceUsd: payload.buyPriceUsd,
        rentalPriceTzs: payload.rentalPriceTzs,
        buyPriceTzs: payload.buyPriceTzs,
        creatorSharePct: 70,
        syndicationPlatforms: payload.syndicationPlatforms,
        rightsConfirmed: payload.rightsConfirmed,
        status: payload.status,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (payload.posterFileName) docData.posterFileName = payload.posterFileName;
      if (payload.keyArtFileName) docData.keyArtFileName = payload.keyArtFileName;
      if (payload.masterFileName) docData.masterFileName = payload.masterFileName;
      if (payload.subtitleFileName) docData.subtitleFileName = payload.subtitleFileName;
      if (payload.trailerUrl) docData.trailerUrl = payload.trailerUrl;

      const created = await addDoc(collection(db, path), docData);
      const newSubmission: FirestoreSubmission = {
        id: created.id,
        ownerId: user.uid,
        title: payload.title,
        director: payload.director,
        cast: payload.cast,
        genre: payload.genre,
        language: payload.language,
        country: payload.country,
        year: payload.year,
        runtimeMinutes: payload.runtimeMinutes,
        synopsis: payload.synopsis,
        rentalPriceUsd: payload.rentalPriceUsd,
        buyPriceUsd: payload.buyPriceUsd,
        rentalPriceTzs: payload.rentalPriceTzs,
        buyPriceTzs: payload.buyPriceTzs,
        creatorSharePct: 70,
        posterFileName: payload.posterFileName,
        keyArtFileName: payload.keyArtFileName,
        masterFileName: payload.masterFileName,
        subtitleFileName: payload.subtitleFileName,
        trailerUrl: payload.trailerUrl,
        syndicationPlatforms: payload.syndicationPlatforms,
        rightsConfirmed: payload.rightsConfirmed,
        status: payload.status,
        createdAtLabel: 'Today',
      };
      setSubmissions((prev) => [newSubmission, ...prev]);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    } finally {
      setSavingFilm(false);
    }
  };

  const handleDeleteDraft = async (submissionId: string) => {
    if (!user) return;
    setDeletingDraftId(submissionId);
    const path = `submissions/${submissionId}`;
    try {
      await deleteDoc(doc(db, 'submissions', submissionId));
      setSubmissions((prev) => prev.filter((item) => item.id !== submissionId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    } finally {
      setDeletingDraftId(null);
    }
  };

  const handleRequestPayout = async (amountUsd: number) => {
    if (!user) {
      onOpenAuthModal?.();
      return;
    }
    setRequestingPayout(true);
    const path = 'payoutRequests';
    try {
      const refCode = `#NP-PAY-${Math.floor(1000 + Math.random() * 9000)}`;
      const cleanAcct = wireDetails.accountNumber.replace(/\s+/g, '');
      const last4 = cleanAcct.slice(-4) || '0000';
      const created = await addDoc(collection(db, path), {
        ownerId: user.uid,
        reference: refCode,
        amountUsd,
        destinationBank: wireDetails.bankName.slice(0, 160),
        accountLast4: last4,
        status: 'requested',
        createdAt: serverTimestamp(),
      });
      setPayoutRequests((prev) => [
        {
          id: created.id,
          date: new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
          reference: refCode,
          type: `Wire Transfer (${wireDetails.bankName})`,
          amountUsd,
          status: 'Requested',
        },
        ...prev,
      ]);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    } finally {
      setRequestingPayout(false);
    }
  };

  const handleRequireSignIn = () => {
    if (onOpenAuthModal) {
      onOpenAuthModal();
    } else {
      void signInWithGoogle();
    }
  };

  // Initial auth hydration screen
  if (!authReady) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-[#0B0B0D] px-5">
        <div className="flex items-center gap-3 text-sm text-[#9A9AA2]">
          <Loader2 className="h-4 w-4 animate-spin text-[#E5B869]" />
          Restoring your Creator Studio session...
        </div>
      </div>
    );
  }

  // Protected /studio Gate for unauthenticated visitors
  if (!user || !creatorProfile) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#0B0B0D] px-5 py-16">
        <div className="glass-card relative w-full max-w-lg overflow-hidden rounded-[6px] border border-white/12 p-8 text-center sm:p-10">
          <div
            aria-hidden="true"
            className="brand-accent-bar absolute top-0 right-0 left-0 h-[2px]"
          />

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#E5B869]/35 bg-[#E5B869]/10 text-[#E5B869]">
            <Lock className="h-5 w-5" />
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            <img
              src={BRAND_ASSETS.iconUrl}
              alt={STUDIO_NAME}
              className="h-6 w-6 object-contain"
            />
            <span className="text-xs font-semibold tracking-wider text-[#9A9AA2] uppercase">
              {STUDIO_NAME} · Creator Studio
            </span>
          </div>

          <h1 className="font-display mt-3 text-4xl font-medium text-[#F4F4F5]">
            Sign in to access your studio
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#9A9AA2]">
            The Creator Studio is protected. Continue with your Google account to manage
            My Films, publish movies for syndication, and track your earnings and CRDB /
            wire payouts.
          </p>

          {authError && (
            <div
              role="alert"
              className="mt-5 rounded-[3px] border border-[#E11D74]/40 bg-[#E11D74]/10 px-4 py-2.5 text-left text-xs text-[#F4F4F5]"
            >
              {authError}
            </div>
          )}

          <button
            type="button"
            disabled={signingIn}
            onClick={() => void signInWithGoogle()}
            className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-[4px] bg-white px-6 py-2.5 text-sm font-semibold text-[#111113] transition-colors hover:bg-[#F4F4F5] disabled:opacity-65 sm:w-auto sm:min-w-[260px]"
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

          <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-[#6E6E77]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#E5B869]" />
            You will stay right here on /studio after signing in
          </p>
        </div>
      </div>
    );
  }

  const pageTitle =
    activeScreen === 'films'
      ? 'My Films'
      : activeScreen === 'publish'
      ? 'Publish & Distribute Your Film'
      : 'Earnings & Payouts';

  return (
    <div className="bg-[#0B0B0D] py-10 text-[#F4F4F5] lg:py-12">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Studio Header with User Google Profile & Sign Out */}
        <div className="flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#E5B869] uppercase">
              {STUDIO_NAME} · Creator Studio
            </p>
            <h1 className="font-display mt-1.5 text-3xl font-medium tracking-tight text-[#F4F4F5] sm:text-4xl">
              {pageTitle}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {/* 3-Tab Studio Switcher */}
            <div
              role="tablist"
              aria-label="Creator Studio views"
              className="flex flex-wrap items-center gap-1 rounded-[3px] border border-white/10 bg-[#121215] p-1"
            >
              {(
                [
                  { id: 'films', label: `My Films (${submissions.length})` },
                  { id: 'publish', label: 'Publish Movie' },
                  { id: 'earnings', label: 'Earnings & Payouts' },
                ] as { id: StudioScreen; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeScreen === tab.id}
                  onClick={() => setActiveScreen(tab.id)}
                  className={`rounded-[2px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    activeScreen === tab.id
                      ? 'bg-[#E5B869] text-[#0B0B0D]'
                      : 'text-[#9A9AA2] hover:text-[#F4F4F5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Signed-in Google Profile Pill */}
            <div className="flex items-center gap-3 rounded-[3px] border border-white/12 bg-[#121215] px-3 py-2">
              {creatorProfile.avatarUrl ? (
                <img
                  src={creatorProfile.avatarUrl}
                  alt={creatorProfile.name}
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E5B869] text-xs font-bold text-[#0B0B0D]">
                  {creatorProfile.name[0]?.toUpperCase() || 'C'}
                </span>
              )}
              <div className="max-w-[160px] text-left">
                <p className="truncate text-xs font-semibold text-[#F4F4F5]">
                  {creatorProfile.name}
                </p>
                <p className="truncate text-[10px] text-[#9A9AA2]">
                  {creatorProfile.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-[3px] border border-white/12 px-2.5 py-1 text-[11px] font-medium text-[#C4C4CC] transition-colors hover:border-white/30 hover:text-[#F4F4F5]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </div>

        {authError && (
          <div className="mt-5 rounded-[3px] border border-[#E11D74]/35 bg-[#E11D74]/10 px-4 py-3 text-xs text-[#F4F4F5]">
            {authError}
          </div>
        )}

        <div className="mt-7">
          {activeScreen === 'films' ? (
            <MyFilmsView
              submissions={submissions}
              loading={loadingSubmissions}
              deletingId={deletingDraftId}
              onPublishNew={() => setActiveScreen('publish')}
              onDeleteDraft={handleDeleteDraft}
            />
          ) : activeScreen === 'publish' ? (
            <PublishFilmView
              wireDetails={wireDetails}
              wireSaved={wireSaved}
              isSignedIn={Boolean(user)}
              savingFilm={savingFilm}
              savingWire={savingWire}
              onSaveWire={handleSaveWire}
              onSubmitFilm={handleSubmitFilm}
              onRequireSignIn={handleRequireSignIn}
            />
          ) : (
            <EarningsPayoutsView
              wireDetails={wireDetails}
              wireSaved={wireSaved}
              isSignedIn={Boolean(user)}
              payoutRequests={payoutRequests}
              requestingPayout={requestingPayout}
              onRequestPayout={handleRequestPayout}
              onEditPayoutMethod={() => setActiveScreen('publish')}
              onRequireSignIn={handleRequireSignIn}
            />
          )}
        </div>
      </div>
    </div>
  );
}
