import { Film, Plus, Trash2, Tv } from 'lucide-react';
import { SYNDICATION_PLATFORMS, formatTzs } from '../../data/films';
import type { FirestoreSubmission } from '../../types/film';

interface MyFilmsViewProps {
  submissions: FirestoreSubmission[];
  loading: boolean;
  deletingId: string | null;
  onPublishNew: () => void;
  onDeleteDraft: (submissionId: string) => Promise<void>;
}

function getPlatformName(id: string): string {
  return SYNDICATION_PLATFORMS.find((p) => p.id === id)?.name || id;
}

export function MyFilmsView({
  submissions,
  loading,
  deletingId,
  onPublishNew,
  onDeleteDraft,
}: MyFilmsViewProps) {
  const draftCount = submissions.filter((s) => s.status === 'draft').length;
  const reviewCount = submissions.filter((s) => s.status === 'in_review').length;

  return (
    <div className="space-y-6">
      {/* Summary Strip & Primary CTA */}
      <div className="glass-card flex flex-col gap-4 rounded-[4px] border border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="text-xs text-[#9A9AA2]">Total Films</p>
            <p className="font-display text-3xl font-medium tabular-nums text-[#F4F4F5]">
              {submissions.length}
            </p>
          </div>
          <div className="h-9 w-px bg-white/10" />
          <div>
            <p className="text-xs text-[#9A9AA2]">In Review</p>
            <p className="font-display text-3xl font-medium tabular-nums text-[#E5B869]">
              {reviewCount}
            </p>
          </div>
          <div className="h-9 w-px bg-white/10" />
          <div>
            <p className="text-xs text-[#9A9AA2]">Drafts</p>
            <p className="font-display text-3xl font-medium tabular-nums text-[#C4C4CC]">
              {draftCount}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onPublishNew}
          className="btn-gold inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-[3px] px-5 py-2 text-xs font-semibold whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          Publish New Movie
        </button>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="glass-card rounded-[4px] border border-white/10 px-6 py-14 text-center text-sm text-[#9A9AA2]">
          Loading your studio catalog...
        </div>
      ) : submissions.length === 0 ? (
        /* Empty State */
        <div className="glass-card flex flex-col items-center justify-center rounded-[4px] border border-dashed border-white/18 px-6 py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5B869]/35 bg-[#E5B869]/10 text-[#E5B869]">
            <Film className="h-5 w-5" />
          </span>
          <h2 className="font-display mt-4 text-3xl font-medium text-[#F4F4F5]">
            No films in your studio yet
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#9A9AA2]">
            Submit your first original film or licensed title to set dual USD/TZS
            pricing, pitch partners like Azam TV and Amazon Prime Video, and start
            earning 70% creator royalties.
          </p>
          <button
            type="button"
            onClick={onPublishNew}
            className="btn-gold mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-[3px] px-6 py-2.5 text-xs font-semibold"
          >
            <Plus className="h-4 w-4" />
            Publish New Movie
          </button>
        </div>
      ) : (
        /* Submissions Grid */
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {submissions.map((item) => {
            const isDraft = item.status === 'draft';
            return (
              <article
                key={item.id}
                className="glass-card flex flex-col justify-between rounded-[4px] border border-white/10 p-5 transition-colors hover:border-white/22"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-semibold text-[#F4F4F5]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#9A9AA2]">
                        {item.director}
                        <span className="mx-1.5 text-white/25">·</span>
                        {item.genre}
                        <span className="mx-1.5 text-white/25">·</span>
                        <span className="tabular-nums">{item.runtimeMinutes} min</span>
                        <span className="mx-1.5 text-white/25">·</span>
                        <span className="tabular-nums">{item.year}</span>
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-[2px] border px-2.5 py-1 text-[11px] font-semibold ${
                        isDraft
                          ? 'border-white/20 bg-white/5 text-[#C4C4CC]'
                          : 'border-[#E5B869]/40 bg-[#E5B869]/12 text-[#E5B869]'
                      }`}
                    >
                      {isDraft ? 'Draft' : 'In Review'}
                    </span>
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#C4C4CC]">
                    {item.synopsis}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/8 pt-3 text-xs tabular-nums">
                    <span className="text-[#9A9AA2]">
                      Rent:{' '}
                      <span className="font-medium text-[#F4F4F5]">
                        ${item.rentalPriceUsd.toFixed(2)} ({formatTzs(item.rentalPriceUsd)})
                      </span>
                    </span>
                    <span className="text-[#9A9AA2]">
                      Buy:{' '}
                      <span className="font-medium text-[#F4F4F5]">
                        ${item.buyPriceUsd.toFixed(2)} ({formatTzs(item.buyPriceUsd)})
                      </span>
                    </span>
                  </div>

                  {item.syndicationPlatforms.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <Tv className="mr-0.5 h-3.5 w-3.5 shrink-0 text-[#6E6E77]" />
                      {item.syndicationPlatforms.map((pid) => (
                        <span
                          key={pid}
                          className="rounded-[2px] border border-white/10 bg-[#0B0B0D] px-2 py-0.5 text-[11px] text-[#9A9AA2]"
                        >
                          {getPlatformName(pid)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/8 pt-3 text-[11px] text-[#6E6E77]">
                  <span>Saved {item.createdAtLabel}</span>
                  {isDraft ? (
                    <button
                      type="button"
                      disabled={deletingId === item.id}
                      onClick={() => void onDeleteDraft(item.id)}
                      className="inline-flex items-center gap-1 text-[#9A9AA2] transition-colors hover:text-[#F87171] disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {deletingId === item.id ? 'Removing...' : 'Delete Draft'}
                    </button>
                  ) : (
                    <span className="text-[#E5B869]">Pending QC &amp; licensing</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
