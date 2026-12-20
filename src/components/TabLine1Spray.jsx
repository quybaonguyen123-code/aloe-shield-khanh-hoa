import React, { useMemo } from 'react';
import {
  Sprout,
  Droplets,
  Calendar,
  ShieldAlert,
  ArrowRight,
  Bug,
  Info,
  CheckCircle2,
  Coins,
  FlaskConical,
  Clock,
} from 'lucide-react';
import {
  CROPS_LINE1,
  CONDITIONS_LINE1,
  CROP_GROUPS_ORDER,
} from '../data/config.js';
import { calculateLine1 } from '../utils/calculations.js';
import {
  formatDateVN,
  formatNumberVN,
  formatVND,
} from '../utils/formatters.js';

const TANK_PRESETS = [0.5, 2, 16, 200];

export default function TabLine1Spray({
  state,
  onChangeState,
  onTransferToOcop,
}) {
  const { cropKey, conditionKey, tankLiters, packageType, sprayDate } = state;

  const groupedCrops = useMemo(() => {
    return CROP_GROUPS_ORDER.map((group) => ({
      group,
      items: Object.entries(CROPS_LINE1).filter(([, v]) => v.group === group),
    }));
  }, []);

  const result = useMemo(
    () =>
      calculateLine1({
        cropKey,
        conditionKey,
        tankLiters,
        packageType,
        sprayDate,
      }),
    [cropKey, conditionKey, tankLiters, packageType, sprayDate]
  );

  const handleTankChange = (val) => {
    const num = Number(val);
    let nextPkg = packageType;
    if (Number.isFinite(num) && num > 0) {
      if (num <= 2) nextPkg = 'bottle1L';
      else if (num >= 16) nextPkg = 'can5L';
    }
    onChangeState({
      ...state,
      tankLiters: val,
      packageType: nextPkg,
    });
  };

  return (
    <div className="space-y-5">
      {/* Thẻ giới thiệu Chăm sóc thân, lá – Tông xanh lá cây tươi nhạt */}
      <div className="bg-white rounded-2xl border-2 border-[#86EFAC] p-4 sm:p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#DCFCE7] text-[#15803D] flex items-center justify-center shrink-0">
            <Sprout className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#16A34A] text-white">
                Chăm sóc thân, lá • Dòng 1
              </span>
              <span className="text-xs font-bold text-[#15803D]">
                Tự động khóa ngưỡng chống cháy lá
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#14532D] mt-1">
              Tính pha chế phẩm &amp; Lịch phun sinh học
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Nhũ tương Gel Nha đam thanh trùng (bám dính tự nhiên) + Dầu Neem ép lạnh (Azadirachtin) + Tinh dầu sả chanh + Xà phòng Kali; tự động khóa ngưỡng an toàn chống cháy lá.
            </p>
          </div>
        </div>
      </div>

      {/* Bố cục 2 cột trên màn hình lớn, 1 cột gọn gàng trên mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Cột nhập liệu */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#BBF7D0] p-4 sm:p-6 shadow-sm space-y-5">
          {/* 1. Loại cây trồng */}
          <div>
            <label
              htmlFor="line1-crop"
              className="block text-sm font-extrabold text-[#15803D] mb-2"
            >
              1. Chọn loại cây trồng
            </label>
            <select
              id="line1-crop"
              value={cropKey}
              onChange={(e) =>
                onChangeState({ ...state, cropKey: e.target.value })
              }
              className="w-full rounded-xl border-2 border-[#86EFAC] bg-[#F0FDF4] px-3.5 py-3 text-sm sm:text-base font-bold text-[#14532D] focus:outline-none focus:border-[#16A34A] focus:bg-white transition"
            >
              {groupedCrops.map(({ group, items }) => (
                <optgroup key={group} label={group}>
                  {items.map(([key, item]) => (
                    <option key={key} value={key}>
                      {item.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            {/* Sâu hại chính & Lưu ý sinh lý */}
            <div className="mt-3 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] p-3.5 space-y-2">
              <div className="flex items-start gap-2 text-xs sm:text-sm">
                <Bug className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#15803D]">Sâu hại chính: </span>
                  <span className="text-slate-700 font-medium">{result.crop.pests}</span>
                </div>
              </div>
              <div className="flex items-start gap-2 text-xs sm:text-sm">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-amber-900">Lưu ý sinh lý: </span>
                  <span className="text-slate-700">{result.crop.note}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Tình trạng cây trồng */}
          <div>
            <div className="text-sm font-extrabold text-[#15803D] mb-2">
              2. Tình trạng cây trồng
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {Object.entries(CONDITIONS_LINE1).map(([key, item]) => {
                const active = conditionKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() =>
                      onChangeState({ ...state, conditionKey: key })
                    }
                    className={`text-left rounded-xl p-3 border-2 transition ${
                      active
                        ? 'border-[#16A34A] bg-[#DCFCE7] shadow-sm'
                        : 'border-slate-200 bg-white hover:border-[#86EFAC]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm font-extrabold ${
                          active ? 'text-[#14532D]' : 'text-slate-800'
                        }`}
                      >
                        {item.label}
                      </span>
                      {active && (
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                      )}
                    </div>
                    <div className="text-xs text-slate-600 font-medium mt-0.5">
                      {item.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Dung tích bình phun */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="line1-tank"
                className="text-sm font-extrabold text-[#15803D]"
              >
                3. Dung tích bình phun (Lít)
              </label>
              <span className="text-xs text-slate-500 font-medium">
                Tự gợi ý Chai 1L / Can 5L
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 mb-2.5">
              {TANK_PRESETS.map((preset) => {
                const active = Number(tankLiters) === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleTankChange(preset)}
                    className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition whitespace-nowrap ${
                      active
                        ? 'bg-[#16A34A] text-white border-[#16A34A] shadow-sm'
                        : 'bg-[#F0FDF4] text-[#15803D] border-[#86EFAC] hover:bg-[#DCFCE7]'
                    }`}
                  >
                    {formatNumberVN(preset)} L
                  </button>
                );
              })}
            </div>
            <div className="relative">
              <input
                id="line1-tank"
                type="number"
                min="0.1"
                step="0.5"
                value={tankLiters}
                onChange={(e) => handleTankChange(e.target.value)}
                placeholder="Nhập số lít tùy chỉnh..."
                className="w-full rounded-xl border-2 border-[#86EFAC] bg-white px-3.5 py-2.5 pr-12 text-base font-extrabold text-[#14532D] focus:outline-none focus:border-[#16A34A]"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">
                Lít
              </span>
            </div>
          </div>

          {/* 4. Quy cách chai/can */}
          <div>
            <div className="text-sm font-extrabold text-[#15803D] mb-2">
              4. Quy cách chai/can đang dùng
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onChangeState({ ...state, packageType: 'bottle1L' })
                }
                className={`text-left rounded-xl p-3 border-2 transition ${
                  packageType === 'bottle1L'
                    ? 'border-[#16A34A] bg-[#DCFCE7]'
                    : 'border-slate-200 bg-white hover:border-[#86EFAC]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-sm text-[#14532D]">
                    Chai 1 Lít (B2C)
                  </span>
                  {Number(tankLiters) <= 2 && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 whitespace-nowrap">
                      Gợi ý
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-1">
                  <span className="currency-nowrap">130.000 đ</span> •{' '}
                  <span className="currency-nowrap">130 đ/ml</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  onChangeState({ ...state, packageType: 'can5L' })
                }
                className={`text-left rounded-xl p-3 border-2 transition ${
                  packageType === 'can5L'
                    ? 'border-[#16A34A] bg-[#DCFCE7]'
                    : 'border-slate-200 bg-white hover:border-[#86EFAC]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-sm text-[#14532D]">
                    Can 5 Lít (B2B)
                  </span>
                  {Number(tankLiters) >= 16 && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 whitespace-nowrap">
                      Gợi ý
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-1">
                  <span className="currency-nowrap">550.000 đ</span> •{' '}
                  <span className="currency-nowrap">110 đ/ml</span>
                </div>
              </button>
            </div>
          </div>

          {/* 5. Ngày phun dự kiến */}
          <div>
            <label
              htmlFor="line1-date"
              className="block text-sm font-extrabold text-[#15803D] mb-2"
            >
              5. Ngày phun dự kiến
            </label>
            <input
              id="line1-date"
              type="date"
              value={sprayDate}
              onChange={(e) =>
                onChangeState({ ...state, sprayDate: e.target.value })
              }
              className="w-full rounded-xl border-2 border-[#86EFAC] bg-[#F0FDF4] px-3.5 py-2.5 text-sm sm:text-base font-bold text-[#14532D] focus:outline-none focus:border-[#16A34A] focus:bg-white"
            />
          </div>
        </div>

        {/* Cột kết quả nổi bật – Tông xanh lá cây tươi nhạt */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border-2 border-[#16A34A] p-4 sm:p-5 shadow-md space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-green-100 pb-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">
                  Định lượng pha thực tế
                </div>
                <div className="text-lg font-extrabold text-[#14532D]">
                  Bình {formatNumberVN(result.volumeL)} Lít
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-500 font-medium">Tỷ lệ pha</div>
                <div className="text-lg font-extrabold text-[#15803D] num-tabular whitespace-nowrap">
                  {formatNumberVN(result.actualRate)} ml/L
                </div>
              </div>
            </div>

            {/* Thông báo khóa ngưỡng chống cháy lá nếu bị kích hoạt */}
            {result.isCapped && (
              <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-300 p-3 text-xs sm:text-sm text-amber-950">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold">Đã khóa ngưỡng chống cháy lá: </span>
                  Liều gốc {formatNumberVN(result.rawRate)} ml/L được hạ về{' '}
                  <strong>{formatNumberVN(result.actualRate)} ml/L</strong> ({result.capReason}).
                </div>
              </div>
            )}

            {/* 2 ô định lượng chính: Chế phẩm + Nước sạch */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-[#16A34A] to-[#15803D] text-white p-3.5">
                <div className="flex items-center gap-1.5 text-green-100 text-xs font-semibold">
                  <FlaskConical className="w-3.5 h-3.5 shrink-0" />
                  <span>Chế phẩm đong</span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold mt-1 num-tabular whitespace-nowrap">
                  {formatNumberVN(result.productMl)} ml
                </div>
                {result.showHouseholdUnits && (
                  <div className="mt-1.5 text-[11px] leading-snug text-amber-200 font-semibold">
                    ~{formatNumberVN(result.teaspoons, 1)} muỗng cà phê (5ml) hoặc ~
                    {formatNumberVN(result.bottleCaps, 1)} nắp chai (10ml)
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-[#F0FDF4] border border-[#86EFAC] p-3.5">
                <div className="flex items-center gap-1.5 text-[#15803D] text-xs font-bold">
                  <Droplets className="w-3.5 h-3.5 shrink-0" />
                  <span>Nước sạch pha</span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#14532D] mt-1 num-tabular whitespace-nowrap">
                  {formatNumberVN(result.waterLiters, 2)} L
                </div>
                <div className="mt-1 text-[11px] text-slate-600 font-medium">
                  Khuấy đều, phun chiều mát
                </div>
              </div>
            </div>

            {/* Chi phí */}
            <div className="rounded-xl bg-[#DCFCE7]/60 border border-[#86EFAC] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#14532D]">
                  <Coins className="w-4 h-4 text-amber-600 shrink-0" />
                  Chi phí mỗi bình phun
                </span>
                <span className="text-lg sm:text-xl font-extrabold text-[#15803D] currency-nowrap">
                  {formatVND(result.tankCost)}
                </span>
              </div>

              {result.showSaoCost && (
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#86EFAC]">
                  <span className="text-xs sm:text-sm font-semibold text-slate-700">
                    Ước tính 1 sào (1.000 m² ≈ 48 L)
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-amber-800 currency-nowrap">
                    {formatVND(result.saoCost)}
                  </span>
                </div>
              )}
            </div>

            {/* Lịch phun & Cách ly */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] p-3">
                <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500 uppercase">
                  <Calendar className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                  <span>Phun tiếp theo</span>
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#14532D] mt-1 whitespace-nowrap">
                  {formatDateVN(result.nextSprayDate)}
                </div>
                <div className="text-[11px] text-[#15803D] font-semibold mt-0.5">
                  Sau {result.nextIntervalDays} ngày
                </div>
              </div>

              <div className="rounded-xl bg-[#DCFCE7] border border-[#86EFAC] p-3">
                <div className="flex items-center gap-1 text-[11px] font-bold text-[#15803D] uppercase">
                  <Clock className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                  <span>Thu hoạch an toàn</span>
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#14532D] mt-1 whitespace-nowrap">
                  {formatDateVN(result.safeHarvestDate)}
                </div>
                <div className="text-[11px] text-[#166534] font-semibold mt-0.5">
                  Cách ly PHI: {result.crop.phiDays} ngày
                </div>
              </div>
            </div>

            {/* Nút hành động liên kết sang Phân hệ 2 */}
            <button
              type="button"
              onClick={() => onTransferToOcop(state)}
              className="w-full py-3.5 px-4 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] active:scale-[0.99] text-[#1B2B1E] font-extrabold text-sm sm:text-base shadow-sm flex items-center justify-center gap-2 transition"
            >
              <span>Chuyển thông tin sang Nhật ký OCOP</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
