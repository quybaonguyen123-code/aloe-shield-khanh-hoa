import React from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  Sprout,
  Scissors,
  Droplets,
  Sparkles,
  MapPin,
  Package,
  Leaf,
  CheckCircle2,
  X,
  Copy,
  Check,
} from 'lucide-react';
import { CROPS_LINE1, FRUITS_LINE2 } from '../data/config.js';
import {
  addDaysISO,
  diffDaysISO,
  formatDateVN,
} from '../utils/formatters.js';
import { buildLotUrl } from '../utils/qrCodec.js';

export default function OcopCertificateCard({ lot, onClose, showShare = true }) {
  const [copied, setCopied] = React.useState(false);

  if (!lot) return null;

  const fruit = FRUITS_LINE2[lot.fruitKey] || FRUITS_LINE2.nho;
  const cropLine1 =
    CROPS_LINE1[lot.cropLine1Key] ||
    CROPS_LINE1[fruit.defaultCropLine1] ||
    null;
  const phiDays =
    cropLine1 !== null ? cropLine1.phiDays : fruit.phiDays ?? 2;

  const actualPhiGap = diffDaysISO(lot.sprayDate, lot.harvestDate);
  const hasPhiDates = actualPhiGap !== null;
  const isPhiSafe = hasPhiDates ? actualPhiGap >= phiDays : true;

  const optimalFreshUntil = addDaysISO(lot.coatDate || lot.harvestDate, fruit.shelfCoated);
  const coatTypeLabel =
    lot.coatType === 'powder'
      ? 'Bột cô đặc pha nước (Dòng 2B – Premix)'
      : 'Màng bảo quản dung dịch (Dòng 2A)';

  const shareUrl = buildLotUrl(lot);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback an toàn nếu không có quyền clipboard
    }
  };

  const timelineSteps = [
    {
      icon: Sprout,
      title: 'Chăm sóc Thân & Lá (Dòng 1)',
      date: formatDateVN(lot.sprayDate),
      detail: cropLine1
        ? `Chế phẩm Nha đam – Neem • Chuẩn cách ly PHI ${phiDays} ngày`
        : `Chế phẩm sinh học Dòng 1 • Chuẩn PHI ${phiDays} ngày`,
      accent: 'bg-[#E8F3EC] text-[#1B5E20] border-[#B7DFC5]',
    },
    {
      icon: Scissors,
      title: 'Ngày thu hoạch tại vườn',
      date: formatDateVN(lot.harvestDate),
      detail: hasPhiDates
        ? `Cách lần phun cuối ${actualPhiGap} ngày (yêu cầu ≥ ${phiDays} ngày)`
        : 'Thu hoạch nông sản đạt độ chín tiêu chuẩn',
      accent: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    {
      icon: Droplets,
      title: 'Phủ màng sinh học ăn được',
      date: formatDateVN(lot.coatDate),
      detail: `${coatTypeLabel} • Công thức ${fruit.formulaLabel}`,
      accent: 'bg-teal-50 text-teal-800 border-teal-200',
    },
    {
      icon: Sparkles,
      title: 'Hạn giữ tươi tối ưu (nhiệt độ thường)',
      date: formatDateVN(optimalFreshUntil),
      detail: `Tươi đến ${fruit.shelfCoated} ngày (+${fruit.shelfCoated - fruit.shelfControl} ngày so với đối chứng không phủ)`,
      accent: 'bg-amber-50 text-amber-900 border-amber-200',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border-2 border-[#2E7D4F] shadow-lg overflow-hidden">
      {/* Header chứng nhận xanh lá */}
      <div className="bg-gradient-to-r from-[#1B5E20] via-[#246B3B] to-[#2E7D4F] text-white p-4 sm:p-6">
        <div className="flex items-start justify-between gap-2.5 mb-3">
          <div className="inline-flex items-center gap-1.5 bg-[#F59E0B] text-[#1B3A1E] font-extrabold text-[11px] sm:text-xs px-3 py-1 rounded-full tracking-wide uppercase shadow-sm leading-snug">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>CHỨNG NHẬN BẢO QUẢN XANH – ALOE-SHIELD OCOP</span>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng thẻ chứng nhận"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">
              {fruit.name}
            </h3>
            <p className="text-emerald-100 text-sm font-medium mt-0.5">
              {lot.farmName || 'Cơ sở sản xuất Nông sản sạch Khánh Hòa'}
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 bg-white/15 border border-white/25 rounded-xl px-3 py-1.5 self-start sm:self-auto">
            <span className="text-xs text-emerald-100">Mã lô:</span>
            <span className="font-extrabold text-sm tracking-wide">
              {(lot.lotCode || 'KH-OCOP').toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Nội dung chi tiết */}
      <div className="p-4 sm:p-6 space-y-5">
        {/* Kiểm tra logic PHI */}
        {isPhiSafe ? (
          <div className="flex items-start gap-3 rounded-xl bg-[#E8F3EC] border border-[#9FD3B1] p-3.5 text-[#144720]">
            <CheckCircle2 className="w-6 h-6 text-[#1B5E20] shrink-0 mt-0.5" />
            <div>
              <div className="font-extrabold text-sm sm:text-base">
                Đạt chuẩn thời gian cách ly an toàn 100%
              </div>
              <p className="text-xs sm:text-sm text-[#245A31] mt-0.5">
                {hasPhiDates
                  ? `Khoảng cách từ ngày phun Dòng 1 (${formatDateVN(lot.sprayDate)}) đến thu hoạch (${formatDateVN(lot.harvestDate)}) là ${actualPhiGap} ngày, đạt chuẩn PHI ≥ ${phiDays} ngày.`
                  : `Lô nông sản áp dụng quy trình sinh học an toàn, chuẩn cách ly PHI ${phiDays} ngày.`}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-3 rounded-xl bg-amber-50 border border-amber-300 p-3.5 text-amber-950">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-extrabold text-sm sm:text-base">
                Cảnh báo thời gian cách ly chưa đủ chuẩn PHI ({phiDays} ngày)
              </div>
              <p className="text-xs sm:text-sm text-amber-900 mt-0.5">
                Khoảng cách hiện ghi nhận là {actualPhiGap} ngày (nhỏ hơn ngưỡng {phiDays} ngày). Đề nghị nhà vườn kiểm tra lại ngày phun và ngày thu hoạch trước khi xuất lô.
              </p>
            </div>
          </div>
        )}

        {/* Thông tin lô hàng */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F4F9F6] rounded-xl p-3.5 border border-[#DCE9E0]">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#2E7D4F] shrink-0 mt-1" />
            <div className="min-w-0">
              <div className="text-xs text-slate-500 font-medium">Địa chỉ nhà vườn / Cơ sở OCOP</div>
              <div className="text-sm font-bold text-slate-800 break-words">
                {lot.address || 'Tỉnh Khánh Hòa'}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Package className="w-4 h-4 text-[#2E7D4F] shrink-0 mt-1" />
            <div className="min-w-0">
              <div className="text-xs text-slate-500 font-medium">Quy cách đóng thùng & Chế phẩm</div>
              <div className="text-sm font-bold text-slate-800 break-words">
                {lot.packSpec || 'Đóng thùng tiêu chuẩn OCOP'}
              </div>
              <div className="text-xs text-[#2E7D4F] font-semibold mt-0.5">
                {coatTypeLabel}
              </div>
            </div>
          </div>
        </div>

        {/* Dòng thời gian (Timeline) */}
        <div>
          <h4 className="text-sm font-extrabold text-[#1B5E20] uppercase tracking-wider mb-3">
            Nhật ký truy xuất minh bạch
          </h4>
          <ol className="relative border-l-2 border-[#B7DFC5] ml-3.5 space-y-4">
            {timelineSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="ml-5 relative">
                  <span
                    className={`absolute -left-[33px] top-0.5 w-7 h-7 rounded-full border flex items-center justify-center shadow-sm ${step.accent}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <div className="bg-white rounded-xl border border-slate-200/90 p-3 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Bước {index + 1} • {step.title}
                      </span>
                      <span className="text-xs sm:text-sm font-extrabold text-[#1B5E20] bg-[#E8F3EC] px-2.5 py-0.5 rounded-full whitespace-nowrap">
                        {step.date}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1.5 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Khung cam kết & Hướng dẫn tiêu dùng */}
        <div className="rounded-xl bg-[#FAF4E6] border border-[#E5D5B2] p-4 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#2E7D4F] text-white flex items-center justify-center shrink-0">
            <Leaf className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wide text-[#1B5E20] mb-1">
              Cam kết & Hướng dẫn tiêu dùng
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              &ldquo;Sản phẩm được bảo vệ bằng màng sinh học ăn được Chitosan – Gelatin – Nha đam (100% không chất bảo quản tổng hợp, cách ly 0 ngày). Chỉ cần rửa nhẹ dưới vòi nước sạch 15 giây trước khi thưởng thức.&rdquo;
            </p>
          </div>
        </div>

        {/* Sao chép liên kết chia sẻ */}
        {showShare && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
            <span className="text-xs text-slate-500">
              Liên kết truy xuất không cần máy chủ (mã hóa Base64 URL-safe)
            </span>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-[#F4F9F6] text-[#1B5E20] border border-[#CBE4D3] hover:bg-[#E8F3EC] transition"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Đã sao chép link
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Sao chép link chứng nhận
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
