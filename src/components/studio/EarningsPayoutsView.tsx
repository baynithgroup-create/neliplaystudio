import { useMemo, useState } from 'react';
import {
  Bar,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Check, Download, Landmark } from 'lucide-react';
import { CREATOR_REVENUE_SHARE_PCT, formatTzs } from '../../data/films';
import type { WireTransferDetails } from '../../types/film';

export interface PayoutHistoryRow {
  id: string;
  date: string;
  reference: string;
  type: string;
  amountUsd: number;
  status: 'Completed' | 'Processing' | 'Requested';
}

interface EarningsPayoutsViewProps {
  wireDetails: WireTransferDetails;
  wireSaved: boolean;
  isSignedIn: boolean;
  payoutRequests: PayoutHistoryRow[];
  requestingPayout: boolean;
  onRequestPayout: (amountUsd: number) => Promise<void>;
  onEditPayoutMethod: () => void;
  onRequireSignIn: () => void;
}

const TITLE_BREAKDOWN = [
  {
    title: 'Siri ya Nyika (The Secret of the Savanna)',
    poster: '/src/assets/images/poster_siri_ya_nyika_1798497641696.jpg',
    totalUsd: 12450,
    neliplayTvod: 4820,
    azamSyndication: 5200,
    amazonDirect: 2430,
    rentals: 1420,
    purchases: 680,
  },
  {
    title: 'Dar es Salaam Nights',
    poster: '/src/assets/images/poster_dar_nights_1798497642430.jpg',
    totalUsd: 4120,
    neliplayTvod: 2820,
    azamSyndication: 1300,
    amazonDirect: 0,
    rentals: 810,
    purchases: 220,
  },
  {
    title: 'Coastal Echoes',
    poster: '/src/assets/images/poster_coastal_echoes_1798497642607.jpg',
    totalUsd: 1850,
    neliplayTvod: 1850,
    azamSyndication: 0,
    amazonDirect: 0,
    rentals: 440,
    purchases: 90,
  },
];

const MONTHLY_EARNINGS = [
  { month: 'Jan', earnings: 980 },
  { month: 'Feb', earnings: 860 },
  { month: 'Mar', earnings: 1820 },
  { month: 'Apr', earnings: 1410 },
  { month: 'May', earnings: 1740 },
  { month: 'Jun', earnings: 1260 },
  { month: 'Jul', earnings: 1120 },
  { month: 'Aug', earnings: 3240 },
  { month: 'Sep', earnings: 2150 },
  { month: 'Oct', earnings: 4120 },
  { month: 'Nov', earnings: 2840 },
  { month: 'Dec', earnings: 4820 },
];

const SAMPLE_HISTORY: PayoutHistoryRow[] = [
  { id: 'h-1', date: 'Dec 15, 2025', reference: '#NP-PAY-8821', type: 'Wire Transfer (CRDB)', amountUsd: 3140, status: 'Completed' },
  { id: 'h-2', date: 'Nov 15, 2025', reference: '#NP-PAY-8210', type: 'Wire Transfer (CRDB)', amountUsd: 2840, status: 'Completed' },
  { id: 'h-3', date: 'Oct 15, 2025', reference: '#NP-PAY-7649', type: 'Wire Transfer (CRDB)', amountUsd: 2120, status: 'Completed' },
  { id: 'h-4', date: 'Sep 15, 2025', reference: '#NP-PAY-7112', type: 'Wire Transfer (CRDB)', amountUsd: 1650, status: 'Completed' },
  { id: 'h-5', date: 'Aug 15, 2025', reference: '#NP-PAY-6533', type: 'Wire Transfer (CRDB)', amountUsd: 1320, status: 'Completed' },
];

function maskAcct(value: string): string {
  const clean = value.replace(/\s+/g, '');
  if (!clean) return 'Not configured';
  if (clean.length <= 4) return clean;
  return `${clean.slice(0, 4)} •••• ${clean.slice(-4)}`;
}

export function EarningsPayoutsView({
  wireDetails,
  wireSaved,
  isSignedIn,
  payoutRequests,
  requestingPayout,
  onRequestPayout,
  onEditPayoutMethod,
  onRequireSignIn,
}: EarningsPayoutsViewProps) {
  const [notice, setNotice] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  const lifetimeUsd = 18420;
  const requestedSum = useMemo(
    () => payoutRequests.reduce((sum, r) => sum + r.amountUsd, 0),
    [payoutRequests]
  );
  const availableUsd = Math.max(0, 4820.5 - requestedSum);
  const mergedHistory = [...payoutRequests, ...SAMPLE_HISTORY];

  const handleRequestClick = async () => {
    setNotice(null);
    if (!isSignedIn) {
      onRequireSignIn();
      return;
    }
    if (!wireSaved || !wireDetails.bankName) {
      setNotice({
        type: 'error',
        text: 'Add and save your bank wire transfer details first before requesting a payout.',
      });
      return;
    }
    if (availableUsd < 10) {
      setNotice({ type: 'error', text: 'Minimum payout threshold is $10.00 USD.' });
      return;
    }
    try {
      const amount = Math.round(availableUsd * 100) / 100;
      await onRequestPayout(amount);
      setNotice({
        type: 'success',
        text: `Payout request for $${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} submitted to ${wireDetails.bankName}.`,
      });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to submit payout request.',
      });
    }
  };

  const handleDownloadCsv = () => {
    const header = 'Date,Reference,Method,Amount USD,Status\n';
    const rows = mergedHistory
      .map(
        (r) =>
          `"${r.date}","${r.reference}","${r.type}",${r.amountUsd.toFixed(2)},"${r.status}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'neliplay-payout-history.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#9A9AA2]">
          Sample creator ledger preview · {CREATOR_REVENUE_SHARE_PCT}% creator share
          applies to live sales.
        </p>
        {notice && (
          <p
            className={`text-xs ${
              notice.type === 'error' ? 'text-[#F87171]' : 'text-[#4ADE80]'
            }`}
            role="status"
          >
            {notice.text}
          </p>
        )}
      </div>

      {/* 4 KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[4px] border border-white/10 bg-[#121215] p-5">
          <p className="text-xs text-[#9A9AA2]">Total Lifetime Earnings</p>
          <p className="mt-2 font-display text-4xl font-medium tabular-nums text-[#F4F4F5]">
            ${lifetimeUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="mt-1.5 text-xs text-[#9A9AA2]">
            {CREATOR_REVENUE_SHARE_PCT}% Creator Share ·{' '}
            <span className="tabular-nums">2,450</span> sales
          </p>
          <p className="mt-2 text-[11px] tabular-nums text-[#4ADE80]">
            +19.4% this month
          </p>
        </div>

        <div className="rounded-[4px] border border-[#E11D74]/45 bg-[#16131B] p-5">
          <p className="text-xs text-[#9A9AA2]">Available for Payout</p>
          <p className="mt-2 font-display text-4xl font-medium tabular-nums text-[#F4F4F5]">
            ${availableUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="mt-1 text-xs tabular-nums text-[#0284C7]">
            {formatTzs(availableUsd)}
          </p>
          <button
            type="button"
            disabled={requestingPayout || availableUsd < 10}
            onClick={() => void handleRequestClick()}
            className="btn-brand mt-3 w-full rounded-[3px] px-3 py-2 text-xs font-semibold disabled:opacity-50"
          >
            {requestingPayout ? 'Requesting...' : 'Request Wire Payout'}
          </button>
        </div>

        <div className="rounded-[4px] border border-white/10 bg-[#121215] p-5">
          <p className="text-xs text-[#9A9AA2]">Next Scheduled Payout</p>
          <p className="mt-2 text-xl font-semibold tabular-nums text-[#F4F4F5]">
            Jan 15, 2027
          </p>
          <p className="mt-1 text-sm tabular-nums text-[#0284C7]">$2,140.00</p>
          <p className="mt-2 text-xs text-[#6E6E77]">
            Automatic monthly bank transfer
          </p>
        </div>

        <div className="rounded-[4px] border border-white/10 bg-[#121215] p-5">
          <p className="text-xs text-[#9A9AA2]">Total Films Monetized</p>
          <p className="mt-2 text-xl font-semibold tabular-nums text-[#F4F4F5]">
            3 Active Titles
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#9A9AA2]">
            Siri ya Nyika, Dar es Salaam Nights, Coastal Echoes
          </p>
        </div>
      </div>

      {/* Main 2-Column Earnings & Payout Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Platform Breakdown Table + Timeline Chart */}
        <div className="space-y-6 rounded-[4px] border border-white/10 bg-[#121215] p-5 lg:col-span-7">
          <div className="border-b border-white/10 pb-3">
            <h2 className="text-sm font-semibold text-[#F4F4F5]">
              Earnings Breakdown by Platform &amp; Title
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[#9A9AA2]">
                  <th className="pb-2.5 pr-3 font-medium">Movie</th>
                  <th className="pb-2.5 pr-3 font-medium text-right">Total</th>
                  <th className="pb-2.5 pr-3 font-medium text-right">Neliplay</th>
                  <th className="pb-2.5 pr-3 font-medium text-right">Azam TV</th>
                  <th className="pb-2.5 pr-3 font-medium text-right">Prime</th>
                  <th className="pb-2.5 font-medium text-right">Sales</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {TITLE_BREAKDOWN.map((row) => (
                  <tr key={row.title}>
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={row.poster}
                          alt={row.title}
                          className="h-11 w-8 shrink-0 rounded-[2px] object-cover"
                        />
                        <span className="max-w-[160px] font-medium leading-tight text-[#F4F4F5]">
                          {row.title}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-right font-semibold tabular-nums text-[#4ADE80]">
                      ${row.totalUsd.toLocaleString()}
                    </td>
                    <td className="py-3 pr-3 text-right tabular-nums text-[#C4C4CC]">
                      ${row.neliplayTvod.toLocaleString()}
                    </td>
                    <td className="py-3 pr-3 text-right tabular-nums text-[#C4C4CC]">
                      {row.azamSyndication > 0
                        ? `$${row.azamSyndication.toLocaleString()}`
                        : '—'}
                    </td>
                    <td className="py-3 pr-3 text-right tabular-nums text-[#C4C4CC]">
                      {row.amazonDirect > 0
                        ? `$${row.amazonDirect.toLocaleString()}`
                        : '—'}
                    </td>
                    <td className="py-3 text-right tabular-nums text-[#9A9AA2]">
                      <div className="text-[#F4F4F5]">{row.rentals.toLocaleString()} R</div>
                      <div>{row.purchases.toLocaleString()} B</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Recharts Monthly Earnings Timeline */}
          <div className="border-t border-white/10 pt-5">
            <h3 className="mb-4 text-xs font-semibold text-[#F4F4F5]">
              Earnings Timeline (USD)
            </h3>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={MONTHLY_EARNINGS}
                  margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                >
                  <XAxis
                    dataKey="month"
                    stroke="#6E6E77"
                    tick={{ fill: '#9A9AA2', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="#6E6E77"
                    tick={{ fill: '#9A9AA2', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${v}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0B0B0D',
                      border: '1px solid rgba(255,255,255,0.14)',
                      borderRadius: '3px',
                      fontSize: '12px',
                      color: '#F4F4F5',
                    }}
                    formatter={(value: unknown) => [
                      `$${Number(value).toLocaleString()}`,
                      'Earnings',
                    ]}
                  />
                  <Bar
                    dataKey="earnings"
                    fill="#E11D74"
                    fillOpacity={0.32}
                    radius={[2, 2, 0, 0]}
                    barSize={18}
                  />
                  <Line
                    type="monotone"
                    dataKey="earnings"
                    stroke="#0284C7"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#F4F4F5', stroke: '#0284C7', strokeWidth: 1.5 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right: Linked Wire Transfer Method & Payout History */}
        <div className="space-y-6 rounded-[4px] border border-white/10 bg-[#121215] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="text-sm font-semibold text-[#F4F4F5]">
                Linked Payout Method
              </h2>
              <button
                type="button"
                onClick={onEditPayoutMethod}
                className="text-xs font-medium text-[#0284C7] hover:underline"
              >
                Edit Payout Method
              </button>
            </div>

            <div className="mt-4 rounded-[3px] border border-white/12 bg-[#0B0B0D] p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] bg-white/8 text-[#0284C7]">
                  <Landmark className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1 text-xs">
                  <p className="font-semibold text-[#F4F4F5]">
                    {wireSaved && wireDetails.accountHolder
                      ? wireDetails.accountHolder
                      : 'No Bank Account Linked'}
                  </p>
                  <p className="mt-1 text-[#9A9AA2]">
                    {wireSaved && wireDetails.bankName
                      ? `${wireDetails.bankName} · ${wireDetails.bankCountry}`
                      : 'Add your bank wire transfer details in the Publish Film tab.'}
                  </p>
                  {wireSaved && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums text-[#C4C4CC]">
                      <span>Acct: {maskAcct(wireDetails.accountNumber)}</span>
                      <span className="text-white/25">·</span>
                      <span>SWIFT: {wireDetails.swiftCode}</span>
                      <span className="text-white/25">·</span>
                      <span>{wireDetails.currency}</span>
                    </div>
                  )}
                  {wireSaved && (
                    <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#4ADE80]">
                      <Check className="h-3 w-3" /> Saved securely
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="text-sm font-semibold text-[#F4F4F5]">
                Recent Payout History
              </h2>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9A9AA2] hover:text-[#F4F4F5]"
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV
              </button>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-[#9A9AA2]">
                    <th className="pb-2 pr-2 font-medium">Date</th>
                    <th className="pb-2 pr-2 font-medium">Reference</th>
                    <th className="pb-2 pr-2 font-medium text-right">Amount</th>
                    <th className="pb-2 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8">
                  {mergedHistory.map((row) => (
                    <tr key={row.id}>
                      <td className="py-2.5 pr-2 whitespace-nowrap text-[#C4C4CC]">
                        {row.date}
                      </td>
                      <td className="py-2.5 pr-2 tabular-nums text-[#F4F4F5]">
                        {row.reference}
                      </td>
                      <td className="py-2.5 pr-2 text-right font-medium tabular-nums text-[#F4F4F5]">
                        ${row.amountUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>
                      <td
                        className={`py-2.5 text-right font-medium ${
                          row.status === 'Completed'
                            ? 'text-[#4ADE80]'
                            : 'text-[#F59E0B]'
                        }`}
                      >
                        {row.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
