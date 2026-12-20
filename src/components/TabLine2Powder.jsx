import React, { useMemo, useState } from 'react';
import {
  Package,
  Thermometer,
  AlertTriangle,
  SlidersHorizontal,
  ArrowRight,
  Info,
  Scale,
  FlaskConical,
  Waves,
} from 'lucide-react';
import { FRUITS_LINE2 } from '../data/config.js';
import { calculateLine2Powder } from '../utils/calculations.js';
import { formatNumberVN, formatVND } from '../utils/formatters.js';

const WEIGHT_PRESETS = [20, 50, 100, 500];
const VOLUME_PRESETS = [1, 2, 5, 10];

export default function TabLine2Powder({
  state,
  onChangeState,
  onTransferToQr,
}) {
  const [showCustomRate, setShowCustomRate] = useState(false);

  const {
    mode,
    inputDirection,
    fruitKey,
    weightKg,
    targetLiters,
    customPowderPerL,
    waterSource,
  } = state;

  const result = useMemo(
    () =>
      calculateLine2Powder({
        mode,
        inputDirection,
        fruitKey,
        weightKg,
        targetLiters,
        customPowderPerL: showCustomRate ? customPowderPerL : null,
        waterSource,
      }),
    [
      mode,
      inputDirection,
      fruitKey,
      weightKg,
      targetLiters,
      showCustomRate,
      customPowderPerL,
      waterSource,
    ]
  );

  const handleFruitChange = (nextKey) => {
    const nextFruit = FRUITS_LINE2[nextKey] || FRUITS_LINE2.nho;
    onChangeState({
      ...state,
      fruitKey: nextKey,
      customPowderPerL: nextFruit.powderPerL,
    });
  };

  return (
    <div className="space-y-5">
      {/* Thẻ tiêu đề Màng bột bao quả – Tông xanh nước biển nhạt */}
      <div className="bg-white rounded-2xl border-2 border-[#7DD3FC] p-4 sm:p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center shrink-0">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0284C7] text-white">
                Màng bột bao quả • Dòng 2B
              </span>
              <span className="text-xs font-bold text-[#0369A1]">
                Tự chia nước sôi / mát đạt chuẩn 55–60°C không cần nhiệt kế
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0C4A6E] mt-1">
              Pha Bột cô đặc hoàn nguyên vào nước (pH 4,2–4,5)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Định lượng chính xác bột cô đặc Chitosan – Gelatin – Nha đam, tự động chia tỷ lệ 40% nước sôi (100°C) + 60% nước thường (28°C) đạt 57°C hòa tan hoàn toàn.
            </p>
          </div>
        </div>
      </div>

      {/* Bố cục chính */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Cột cấu hình đầu vào */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#BAE6FD] p-4 sm:p-6 shadow-sm space-y-5">
          {/* 1. Chế độ sản phẩm */}
          <div>
            <div className="text-sm font-extrabold text-[#0369A1] mb-2">
              1. Chọn chế độ sản phẩm
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onChangeState({ ...state, mode: 'powder100' })}
                className={`text-left rounded-xl p-3.5 border-2 transition ${
                  mode === 'powder100'
                    ? 'border-[#0284C7] bg-[#E0F2FE] shadow-sm'
                    : 'border-slate-200 bg-white hover:border-[#7DD3FC]'
                }`}
              >
                <div className="font-extrabold text-sm text-[#0C4A6E]">
                  Bột cô đặc 100% (Premix khô)
                </div>
                <div className="text-xs text-slate-600 mt-1 leading-snug">
                  <strong className="currency-nowrap text-[#0369A1]">3.000 đ/g</strong>{' '}
                  (<span className="currency-nowrap">60.000 đ</span>/gói 20g) • HSD 12–18 tháng
                </div>
              </button>

              <button
                type="button"
                onClick={() => onChangeState({ ...state, mode: 'kitGel' })}
                className={`text-left rounded-xl p-3.5 border-2 transition ${
                  mode === 'kitGel'
                    ? 'border-[#0284C7] bg-[#E0F2FE] shadow-sm'
                    : 'border-slate-200 bg-white hover:border-[#7DD3FC]'
                }`}
              >
                <div className="font-extrabold text-sm text-[#0C4A6E]">
                  Bộ Kit (Bột + Gel nha đam tươi)
                </div>
                <div className="text-xs text-slate-600 mt-1 leading-snug">
                  Tỷ lệ <strong>250 ml gel tươi / lít</strong> dung dịch màng
                </div>
              </button>
            </div>
          </div>

          {/* 2. Chiều nhập liệu */}
          <div>
            <div className="text-sm font-extrabold text-[#0369A1] mb-2">
              2. Chọn chiều nhập liệu
            </div>
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F0F9FF] border border-[#7DD3FC] mb-3">
              <button
                type="button"
                onClick={() =>
                  onChangeState({ ...state, inputDirection: 'byWeight' })
                }
                className={`py-2 px-2 rounded-lg text-xs sm:text-sm font-extrabold transition ${
                  inputDirection === 'byWeight'
                    ? 'bg-[#0284C7] text-white shadow-sm'
                    : 'text-[#0369A1] hover:bg-white/60'
                }`}
              >
                Theo khối lượng quả (kg)
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeState({ ...state, inputDirection: 'byVolume' })
                }
                className={`py-2 px-2 rounded-lg text-xs sm:text-sm font-extrabold transition ${
                  inputDirection === 'byVolume'
                    ? 'bg-[#0284C7] text-white shadow-sm'
                    : 'text-[#0369A1] hover:bg-white/60'
                }`}
              >
                Theo thể tích nước (Lít)
              </button>
            </div>

            {inputDirection === 'byWeight' ? (
              <div className="space-y-2.5">
                <div className="grid grid-cols-4 gap-2">
                  {WEIGHT_PRESETS.map((kg) => {
                    const active = Number(weightKg) === kg;
                    return (
                      <button
                        key={kg}
                        type="button"
                        onClick={() =>
                          onChangeState({ ...state, weightKg: kg })
                        }
                        className={`py-2.5 px-1.5 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition whitespace-nowrap ${
                          active
                            ? 'bg-[#0284C7] text-white border-[#0284C7]'
                            : 'bg-[#F0F9FF] text-[#0369A1] border-[#7DD3FC]'
                        }`}
                      >
                        {kg} kg
                      </button>
                    );
                  })}
                </div>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={weightKg}
                    onChange={(e) =>
                      onChangeState({ ...state, weightKg: e.target.value })
                    }
                    className="w-full rounded-xl border-2 border-[#7DD3FC] bg-white px-3.5 py-2.5 pr-12 text-base font-extrabold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7]"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">
                    kg
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-4 gap-2">
                  {VOLUME_PRESETS.map((lit) => {
                    const active = Number(targetLiters) === lit;
                    return (
                      <button
                        key={lit}
                        type="button"
                        onClick={() =>
                          onChangeState({ ...state, targetLiters: lit })
                        }
                        className={`py-2.5 px-1.5 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition whitespace-nowrap ${
                          active
                            ? 'bg-[#0284C7] text-white border-[#0284C7]'
                            : 'bg-[#F0F9FF] text-[#0369A1] border-[#7DD3FC]'
                        }`}
                      >
                        {lit} L
                      </button>
                    );
                  })}
                </div>
                <div className="relative">
                  <input
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={targetLiters}
                    onChange={(e) =>
                      onChangeState({ ...state, targetLiters: e.target.value })
                    }
                    className="w-full rounded-xl border-2 border-[#7DD3FC] bg-white px-3.5 py-2.5 pr-12 text-base font-extrabold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7]"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">
                    Lít
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 3. Loại nông sản & Tùy chỉnh g/L */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="line2b-fruit"
                className="text-sm font-extrabold text-[#0369A1]"
              >
                3. Loại nông sản
              </label>
              <button
                type="button"
                onClick={() => {
                  const next = !showCustomRate;
                  setShowCustomRate(next);
                  if (next && !customPowderPerL) {
                    onChangeState({
                      ...state,
                      customPowderPerL: result.fruit.powderPerL,
                    });
                  }
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0284C7] hover:text-[#0369A1]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                {showCustomRate ? 'Dùng định mức chuẩn' : 'Chỉnh tay g/L'}
              </button>
            </div>
            <select
              id="line2b-fruit"
              value={fruitKey}
              onChange={(e) => handleFruitChange(e.target.value)}
              className="w-full rounded-xl border-2 border-[#7DD3FC] bg-[#F0F9FF] px-3.5 py-3 text-sm sm:text-base font-bold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7] focus:bg-white"
            >
              {Object.entries(FRUITS_LINE2).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.name} ({item.powderPerL} g/L)
                </option>
              ))}
            </select>

            {showCustomRate && (
              <div className="mt-2.5 rounded-xl bg-[#F0F9FF] border border-[#7DD3FC] p-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#0369A1]">
                  <span>Định mức bột tùy chỉnh (g/L)</span>
                  <span>Chuẩn: {result.fruit.powderPerL} g/L</span>
                </div>
                <input
                  type="number"
                  min="5"
                  max="60"
                  step="1"
                  value={customPowderPerL}
                  onChange={(e) =>
                    onChangeState({
                      ...state,
                      customPowderPerL: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border-2 border-[#7DD3FC] bg-white px-3 py-2 text-sm font-extrabold text-[#0C4A6E]"
                />
              </div>
            )}

            {/* Cảnh báo định mức quá thấp / quá cao */}
            {result.rateWarning && (
              <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-300 p-3 text-xs sm:text-sm text-amber-950 font-semibold">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{result.rateWarning.message}</span>
              </div>
            )}
          </div>

          {/* 4. Nguồn nước sử dụng */}
          <div>
            <div className="text-sm font-extrabold text-[#0369A1] mb-2">
              4. Nguồn nước pha chế
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onChangeState({ ...state, waterSource: 'ro' })}
                className={`text-left rounded-xl p-3 border-2 transition ${
                  waterSource === 'ro'
                    ? 'border-[#0284C7] bg-[#E0F2FE]'
                    : 'border-slate-200 bg-white hover:border-[#7DD3FC]'
                }`}
              >
                <div className="text-sm font-extrabold text-[#0C4A6E]">
                  Nước RO / Nước mưa
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Đạt chuẩn, giữ pH 4,2–4,5 ổn định
                </div>
              </button>

              <button
                type="button"
                onClick={() => onChangeState({ ...state, waterSource: 'tap' })}
                className={`text-left rounded-xl p-3 border-2 transition ${
                  waterSource === 'tap'
                    ? 'border-blue-700 bg-blue-50'
                    : 'border-slate-200 bg-white hover:border-blue-300'
                }`}
              >
                <div className="text-sm font-extrabold text-[#0C4A6E]">
                  Nước máy / Nước giếng
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Độ kiềm cao • Bật hướng dẫn bù pH
                </div>
              </button>
            </div>

            {/* Hộp cảnh báo xanh dương bù pH */}
            {result.needsPhAdjustment && (
              <div className="mt-3 rounded-xl bg-blue-50 border-2 border-blue-400 p-3.5 flex items-start gap-2.5 text-blue-950">
                <Info className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm leading-relaxed">
                  <div className="font-extrabold text-blue-900">
                    Khuyến nghị bù pH cho nước máy / nước giếng:
                  </div>
                  <p className="mt-0.5">
                    Bổ sung{' '}
                    <strong>+{formatNumberVN(result.acidGrams, 1)} g</strong> Axit Malic / Ascorbic (hoặc{' '}
                    <strong>+{formatNumberVN(result.lacticAcidMl, 1)} ml</strong> Axit Lactic 88%) để khóa pH ở{' '}
                    <strong>4,2–4,5</strong>, ngăn đục màng và kết tủa Chitosan.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Cột kết quả & Hướng dẫn pha động 3 bước */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-2xl border-2 border-[#0284C7] p-4 sm:p-5 shadow-md space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                  Định lượng mẻ pha
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-[#0C4A6E]">
                  {formatNumberVN(result.solutionL, 1)} Lít dung dịch màng
                </div>
              </div>
              <div className="text-right bg-[#E0F2FE] px-3 py-1.5 rounded-xl">
                <div className="text-[11px] font-bold text-[#075985]">
                  {inputDirection === 'byWeight' ? 'Khối lượng lô' : 'Phủ tối đa'}
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#0C4A6E] whitespace-nowrap">
                  {formatNumberVN(result.effectiveWeightKg, 0)} kg quả
                </div>
              </div>
            </div>

            {/* Bột cần cân + Chi phí */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#0369A1] text-white p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-100">
                  <Scale className="w-4 h-4 shrink-0" />
                  <span>Khối lượng bột cần cân</span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold mt-1 num-tabular whitespace-nowrap">
                  {formatNumberVN(result.powderGrams, 1)} g
                </div>
                <div className="text-xs text-amber-200 font-bold mt-1">
                  = {formatNumberVN(result.packs20g, 2)} gói 20g /{' '}
                  {formatNumberVN(result.scoops10g, 2)} muỗng 10g
                </div>
              </div>

              <div className="rounded-2xl bg-[#E0F2FE] border border-[#7DD3FC] p-4 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-[#075985]">
                    Dự toán chi phí bột
                  </div>
                  <div className="text-2xl font-extrabold text-[#0C4A6E] mt-1 currency-nowrap">
                    {formatVND(result.batchCost)}
                  </div>
                </div>
                <div className="text-xs font-bold text-amber-900 mt-1.5 pt-1.5 border-t border-[#7DD3FC] flex items-center justify-between gap-2">
                  <span>Chi phí / 1 kg quả:</span>
                  <span className="currency-nowrap font-extrabold">
                    {formatVND(result.costPerKg)}/kg
                  </span>
                </div>
              </div>
            </div>

            {/* Chia nước cân bằng nhiệt 57°C */}
            <div className="rounded-2xl bg-[#F0F9FF] border border-[#7DD3FC] p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0369A1]">
                <Thermometer className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Tỷ lệ chia nước cân bằng nhiệt 57°C (không cần nhiệt kế)</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-white border border-[#BAE6FD] p-3">
                  <div className="text-[11px] font-bold text-slate-500">
                    Nước ấm 55–60°C (25%)
                  </div>
                  <div className="text-lg font-extrabold text-[#0C4A6E] num-tabular whitespace-nowrap">
                    {formatNumberVN(result.warmWaterMl, 0)} ml
                  </div>
                  <div className="text-[11px] text-amber-800 font-bold mt-0.5 leading-snug">
                    {formatNumberVN(result.boilingWaterMl, 0)} ml sôi +{' '}
                    {formatNumberVN(result.coolMixWarmMl, 0)} ml mát
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-[#BAE6FD] p-3">
                  <div className="text-[11px] font-bold text-slate-500">
                    Nước nguội hạ nhiệt ≤32°C
                  </div>
                  <div className="text-lg font-extrabold text-[#0C4A6E] num-tabular whitespace-nowrap">
                    {formatNumberVN(result.coldTopUpMl, 0)} ml
                  </div>
                  <div className="text-[11px] text-[#0369A1] font-semibold mt-0.5">
                    {result.isKit ? '50% thể tích (Bộ Kit)' : '75% thể tích (Bột 100%)'}
                  </div>
                </div>
              </div>

              {result.isKit && (
                <div className="rounded-xl bg-[#E0F2FE] border border-[#7DD3FC] p-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-[#0369A1] shrink-0" />
                    <div>
                      <div className="text-xs font-extrabold text-[#0C4A6E]">
                        Gel Nha đam tươi thanh trùng (25%)
                      </div>
                      <div className="text-[11px] text-[#075985]">
                        Tương đương {formatNumberVN(result.gelBottles250ml, 2)} chai 250 ml
                      </div>
                    </div>
                  </div>
                  <span className="text-base font-extrabold text-[#0369A1] whitespace-nowrap">
                    {formatNumberVN(result.aloeGelMl, 0)} ml
                  </span>
                </div>
              )}
            </div>

            {/* Khối Hướng dẫn pha động 3 bước */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#0369A1]">
                <Waves className="w-4 h-4 shrink-0" />
                <span>Hướng dẫn pha chế 3 bước (số liệu tự động)</span>
              </div>

              <div className="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] p-3.5 text-xs sm:text-sm text-slate-800 space-y-2.5 leading-relaxed">
                <div>
                  <span className="inline-block font-extrabold text-[#0369A1] mr-1">
                    Bước 1 (Pha nước ấm 55–60°C &amp; Hòa tan bột):
                  </span>
                  Trộn <strong>{formatNumberVN(result.boilingWaterMl, 0)} ml</strong> nước sôi +{' '}
                  <strong>{formatNumberVN(result.coolMixWarmMl, 0)} ml</strong> nước nguội thành{' '}
                  <strong>{formatNumberVN(result.warmWaterMl, 0)} ml</strong> nước ấm. Khuấy tạo dòng xoáy, rắc thật từ từ{' '}
                  <strong>{formatNumberVN(result.powderGrams, 1)} g</strong> bột (
                  <strong>{formatNumberVN(result.scoops10g, 2)}</strong> muỗng 10g) vào khuấy liên tục 10–15 phút cho tan trong hoàn toàn.
                </div>

                <div className="pt-2 border-t border-[#BAE6FD]">
                  <span className="inline-block font-extrabold text-[#0369A1] mr-1">
                    Bước 2 (Hạ nhiệt &amp; Định mức):
                  </span>
                  Châm thêm <strong>{formatNumberVN(result.coldTopUpMl, 0)} ml</strong> nước sạch nguội
                  {result.isKit && (
                    <>
                      {' '}
                      (sau đó rót thêm <strong>{formatNumberVN(result.aloeGelMl, 0)} ml</strong> Gel nha đam thanh trùng ≈{' '}
                      <strong>{formatNumberVN(result.gelBottles250ml, 2)}</strong> chai 250 ml, khuấy nhẹ 2 phút)
                    </>
                  )}{' '}
                  để đủ <strong>{formatNumberVN(result.solutionL, 1)} L</strong> và hạ nhiệt độ về dưới 32°C.
                </div>

                <div className="pt-2 border-t border-[#BAE6FD]">
                  <span className="inline-block font-extrabold text-[#0369A1] mr-1">
                    Bước 3 (Lắng bọt &amp; Nhúng quả):
                  </span>
                  Để nghỉ 10–15 phút cho tan hết bọt khí, kiểm tra dung dịch trong mát rồi nhúng quả{' '}
                  <strong>{result.fruit.dipSec} giây</strong>, hong quạt mát{' '}
                  <strong>{result.fruit.dryMin} phút</strong>.
                </div>
              </div>
            </div>

            {/* Hộp cảnh báo vàng cam cố định */}
            <div className="rounded-xl bg-amber-50 border-2 border-[#F59E0B] p-3.5 flex items-start gap-2.5 text-amber-950">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm font-bold leading-relaxed">
                Không đổ bột vào nước sôi 100°C (gây đứt mạch Gelatin); không dùng Axit Citric pha cùng hệ Chitosan – Gel nha đam tươi (gây kết tủa); không nhúng quả khi dung dịch còn nóng trên 35°C.
              </div>
            </div>

            {/* Nút liên kết sang Tạo Tem QR OCOP */}
            <button
              type="button"
              onClick={() =>
                onTransferToQr({
                  fruitKey,
                  solutionL: result.solutionL,
                  effectiveWeightKg: result.effectiveWeightKg,
                })
              }
              className="w-full py-3.5 px-4 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] active:scale-[0.99] text-[#1B2B1E] font-extrabold text-sm sm:text-base shadow-sm flex items-center justify-center gap-2 transition"
            >
              <span>Chuyển mẻ pha sang Tạo Tem QR OCOP</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
