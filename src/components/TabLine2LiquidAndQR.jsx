import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Droplets,
  Timer,
  Wind,
  QrCode,
  Download,
  Eye,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  FlaskConical,
} from 'lucide-react';
import { FRUITS_LINE2 } from '../data/config.js';
import { calculateLine2Liquid } from '../utils/calculations.js';
import {
  formatNumberVN,
  formatVND,
  generateLotCode,
} from '../utils/formatters.js';
import { buildLotUrl } from '../utils/qrCodec.js';
import { renderOcopLabelToCanvas } from '../utils/qrLabelCanvas.js';
import OcopCertificateCard from './OcopCertificateCard.jsx';

const WEIGHT_PRESETS = [20, 50, 100, 500];

export default function TabLine2LiquidAndQR({
  liquidState,
  onChangeLiquidState,
  qrForm,
  onChangeQrForm,
  qrSectionRef,
}) {
  const canvasRef = useRef(null);
  const [showCertPreview, setShowCertPreview] = useState(false);
  const [qrError, setQrError] = useState('');

  const result = useMemo(
    () =>
      calculateLine2Liquid({
        fruitKey: liquidState.fruitKey,
        weightKg: liquidState.weightKg,
      }),
    [liquidState.fruitKey, liquidState.weightKg]
  );

  const selectedQrFruit = FRUITS_LINE2[qrForm.fruitKey] || FRUITS_LINE2.nho;
  const lotUrl = useMemo(() => buildLotUrl(qrForm), [qrForm]);

  useEffect(() => {
    let active = true;
    const draw = async () => {
      try {
        setQrError('');
        await renderOcopLabelToCanvas(canvasRef.current, {
          url: lotUrl,
          lotCode: qrForm.lotCode,
          fruitName: selectedQrFruit.name,
        });
      } catch {
        if (active) {
          setQrError('Không thể tạo ảnh tem QR lúc này. Vui lòng thử lại.');
        }
      }
    };
    draw();
    return () => {
      active = false;
    };
  }, [lotUrl, qrForm.lotCode, selectedQrFruit.name]);

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    const cleanCode = (qrForm.lotCode || 'KH-OCOP')
      .replace(/[^a-zA-Z0-9-_]/g, '')
      .toUpperCase();
    a.href = dataUrl;
    a.download = `Tem-OCOP-${cleanCode}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleSyncFromPartA = () => {
    const f = FRUITS_LINE2[liquidState.fruitKey] || FRUITS_LINE2.nho;
    onChangeQrForm({
      ...qrForm,
      fruitKey: liquidState.fruitKey,
      cropLine1Key: f.defaultCropLine1,
      lotCode: generateLotCode(f.shortCode, qrForm.coatDate),
      coatType: 'liquid',
    });
    qrSectionRef?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const maxShelf = Math.max(result.fruit.shelfCoated, 1);
  const controlPercent = Math.round((result.fruit.shelfControl / maxShelf) * 100);

  return (
    <div className="space-y-6">
      {/* PHẦN A – Bộ tính toán Màng lỏng bao quả (Tông xanh nước biển nhạt) */}
      <section className="bg-white rounded-2xl border-2 border-[#7DD3FC] p-4 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-sky-100 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center shrink-0">
              <Droplets className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0284C7] text-white">
                Màng lỏng bao quả • Dòng 2A
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0C4A6E] mt-1">
                Tính toán Màng bảo quản dung dịch pha sẵn
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Đơn giá chuẩn:{' '}
                <strong className="text-[#0369A1] currency-nowrap">
                  60.000 đ/lít
                </strong>{' '}
                (đã tính hệ số hao hụt bồn nhúng 1,15 và làm tròn bội số 0,5 L)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSyncFromPartA}
            className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-2 rounded-xl bg-[#E0F2FE] text-[#0369A1] border border-[#7DD3FC] hover:bg-[#BAE6FD] transition whitespace-nowrap"
          >
            <QrCode className="w-4 h-4 shrink-0" />
            Đưa sang form Tem QR
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Cột nhập liệu Phần A */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label
                htmlFor="line2a-fruit"
                className="block text-sm font-extrabold text-[#0369A1] mb-2"
              >
                1. Chọn loại nông sản
              </label>
              <select
                id="line2a-fruit"
                value={liquidState.fruitKey}
                onChange={(e) =>
                  onChangeLiquidState({
                    ...liquidState,
                    fruitKey: e.target.value,
                  })
                }
                className="w-full rounded-xl border-2 border-[#7DD3FC] bg-[#F0F9FF] px-3.5 py-3 text-sm sm:text-base font-bold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7] focus:bg-white"
              >
                {Object.entries(FRUITS_LINE2).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.name}
                  </option>
                ))}
              </select>

              {/* Hộp Công thức chuẩn */}
              <div className="mt-3 rounded-xl bg-[#E0F2FE] border border-[#7DD3FC] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0369A1]">
                  <FlaskConical className="w-4 h-4 shrink-0" />
                  <span>Công thức chuẩn khuyên dùng</span>
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#0C4A6E] mt-1">
                  {result.fruit.formulaLabel}
                </div>
                <p className="text-xs text-[#075985] mt-1 leading-relaxed">
                  {result.fruit.benefitNote} (Định mức phủ ≈ {result.fruit.kgPerL} kg quả/L)
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="line2a-weight"
                className="block text-sm font-extrabold text-[#0369A1] mb-2"
              >
                2. Khối lượng lô hàng (kg)
              </label>
              <div className="grid grid-cols-4 gap-2 mb-2.5">
                {WEIGHT_PRESETS.map((kg) => {
                  const active = Number(liquidState.weightKg) === kg;
                  return (
                    <button
                      key={kg}
                      type="button"
                      onClick={() =>
                        onChangeLiquidState({ ...liquidState, weightKg: kg })
                      }
                      className={`py-2.5 px-1.5 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition whitespace-nowrap ${
                        active
                          ? 'bg-[#0284C7] text-white border-[#0284C7]'
                          : 'bg-[#F0F9FF] text-[#0369A1] border-[#7DD3FC] hover:bg-[#E0F2FE]'
                      }`}
                    >
                      {kg} kg
                    </button>
                  );
                })}
              </div>
              <div className="relative">
                <input
                  id="line2a-weight"
                  type="number"
                  min="1"
                  step="1"
                  value={liquidState.weightKg}
                  onChange={(e) =>
                    onChangeLiquidState({
                      ...liquidState,
                      weightKg: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border-2 border-[#7DD3FC] bg-white px-3.5 py-2.5 pr-12 text-base font-extrabold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7]"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">
                  kg
                </span>
              </div>
            </div>
          </div>

          {/* Cột kết quả Phần A */}
          <div className="lg:col-span-7 space-y-4">
            {/* 3 thẻ kết quả chính */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#0369A1] text-white p-4">
                <div className="text-xs font-semibold text-sky-100">
                  Dung dịch màng cần dùng
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold mt-1 num-tabular whitespace-nowrap">
                  {formatNumberVN(result.solutionL, 1)} L
                </div>
                <div className="text-[11px] text-sky-100 mt-0.5">
                  Cho lô {formatNumberVN(result.weight, 0)} kg
                </div>
              </div>

              <div className="rounded-2xl bg-[#E0F2FE] border border-[#7DD3FC] p-4">
                <div className="text-xs font-bold text-[#075985]">
                  Chi phí cả lô hàng
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#0C4A6E] mt-1 currency-nowrap">
                  {formatVND(result.batchCost)}
                </div>
                <div className="text-[11px] text-[#0369A1] mt-0.5">
                  60.000 đ / lít màng
                </div>
              </div>

              <div className="rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] p-4">
                <div className="text-xs font-bold text-slate-600">
                  Chi phí trên 1 kg
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-amber-800 mt-1 currency-nowrap">
                  {formatVND(result.costPerKg)}
                </div>
                <div className="text-[11px] text-[#0369A1] font-semibold mt-0.5">
                  Tối ưu lợi nhuận nhà vườn
                </div>
              </div>
            </div>

            {/* 2 thẻ kỹ thuật */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] p-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#7DD3FC] flex items-center justify-center text-[#0369A1] shrink-0">
                  <Timer className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-slate-500 uppercase">
                    Nhúng / Phun phủ
                  </div>
                  <div className="text-base sm:text-lg font-extrabold text-[#0C4A6E] whitespace-nowrap">
                    {result.fruit.dipSec} giây
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] p-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#7DD3FC] flex items-center justify-center text-[#0369A1] shrink-0">
                  <Wind className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-slate-500 uppercase">
                    Hong quạt mát 25–30°C
                  </div>
                  <div className="text-base sm:text-lg font-extrabold text-[#0C4A6E] whitespace-nowrap">
                    {result.fruit.dryMin} phút
                  </div>
                </div>
              </div>
            </div>

            {/* Thanh tiến trình so sánh độ tươi ở nhiệt độ thường */}
            <div className="rounded-2xl bg-[#F0F9FF] border border-[#7DD3FC] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs sm:text-sm font-extrabold text-[#0369A1]">
                  So sánh độ tươi ở nhiệt độ thường
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#F59E0B] text-[#1B2B1E] whitespace-nowrap shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  +{result.extraDays} ngày tươi thêm
                </span>
              </div>

              <div className="space-y-2.5">
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                    <span>Đối chứng (không phủ màng)</span>
                    <span className="whitespace-nowrap">
                      {result.fruit.shelfControl} ngày
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-slate-400 transition-all duration-500"
                      style={{ width: `${controlPercent}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-extrabold text-[#0369A1] mb-1">
                    <span>Phủ màng ALOE-SHIELD OCOP</span>
                    <span className="whitespace-nowrap">
                      {result.fruit.shelfCoated} ngày
                    </span>
                  </div>
                  <div className="h-3.5 rounded-full bg-[#BAE6FD] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#0369A1] transition-all duration-500"
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHẦN B – Bộ khởi tạo Tem QR Truy xuất Bảo quản Xanh (OCOP) */}
      <section
        ref={qrSectionRef}
        className="bg-white rounded-2xl border-2 border-[#7DD3FC] p-4 sm:p-6 shadow-sm space-y-5 scroll-mt-24"
      >
        <div className="flex items-start gap-3 border-b border-sky-100 pb-4">
          <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] border border-[#7DD3FC] text-[#0369A1] flex items-center justify-center shrink-0">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#1B2B1E]">
              Phần B • Truy xuất 100% Client-side
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0C4A6E] mt-1">
              Bộ khởi tạo Tem QR Truy xuất Bảo quản Xanh (OCOP)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Mã hóa UTF-8 Base64 URL-safe trực tiếp trong mã QR (không cần máy chủ), xuất ảnh tem in chuẩn vuông 35×35 mm sắc nét.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Form nhập liệu */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-extrabold text-[#0369A1] uppercase mb-1.5">
                  Mã lô hàng
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={qrForm.lotCode}
                    onChange={(e) =>
                      onChangeQrForm({ ...qrForm, lotCode: e.target.value })
                    }
                    placeholder="VD: KH-NHO-261220"
                    className="w-full rounded-xl border-2 border-[#7DD3FC] bg-[#F0F9FF] px-3 py-2.5 text-sm font-extrabold text-[#0C4A6E] uppercase focus:outline-none focus:border-[#0284C7] focus:bg-white"
                  />
                  <button
                    type="button"
                    title="Tự sinh mã lô mới"
                    onClick={() =>
                      onChangeQrForm({
                        ...qrForm,
                        lotCode: generateLotCode(
                          selectedQrFruit.shortCode,
                          qrForm.coatDate
                        ),
                      })
                    }
                    className="px-3 rounded-xl border-2 border-[#7DD3FC] bg-white hover:bg-[#E0F2FE] text-[#0369A1] transition shrink-0"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#0369A1] uppercase mb-1.5">
                  Loại nông sản
                </label>
                <select
                  value={qrForm.fruitKey}
                  onChange={(e) => {
                    const nextKey = e.target.value;
                    const nextFruit = FRUITS_LINE2[nextKey] || FRUITS_LINE2.nho;
                    onChangeQrForm({
                      ...qrForm,
                      fruitKey: nextKey,
                      cropLine1Key: nextFruit.defaultCropLine1,
                      lotCode: generateLotCode(
                        nextFruit.shortCode,
                        qrForm.coatDate
                      ),
                    });
                  }}
                  className="w-full rounded-xl border-2 border-[#7DD3FC] bg-[#F0F9FF] px-3 py-2.5 text-sm font-bold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7] focus:bg-white"
                >
                  {Object.entries(FRUITS_LINE2).map(([key, item]) => (
                    <option key={key} value={key}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-extrabold text-[#0369A1] uppercase mb-1.5">
                  Tên nhà vườn / Cơ sở OCOP
                </label>
                <input
                  type="text"
                  value={qrForm.farmName}
                  onChange={(e) =>
                    onChangeQrForm({ ...qrForm, farmName: e.target.value })
                  }
                  placeholder="VD: HTX Nông sản Sạch Thái An"
                  className="w-full rounded-xl border-2 border-[#7DD3FC] bg-white px-3 py-2.5 text-sm font-semibold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7]"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-[#0369A1] uppercase mb-1.5">
                  Địa chỉ cơ sở
                </label>
                <input
                  type="text"
                  value={qrForm.address}
                  onChange={(e) =>
                    onChangeQrForm({ ...qrForm, address: e.target.value })
                  }
                  placeholder="VD: Phường Ninh Chử, tỉnh Khánh Hòa"
                  className="w-full rounded-xl border-2 border-[#7DD3FC] bg-white px-3 py-2.5 text-sm font-semibold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-extrabold text-[#0369A1] uppercase mb-1.5">
                  Quy cách đóng thùng
                </label>
                <input
                  type="text"
                  value={qrForm.packSpec}
                  onChange={(e) =>
                    onChangeQrForm({ ...qrForm, packSpec: e.target.value })
                  }
                  placeholder="VD: Thùng carton 5 kg nguyên chùm"
                  className="w-full rounded-xl border-2 border-[#7DD3FC] bg-white px-3 py-2.5 text-sm font-semibold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#0369A1] uppercase mb-1.5">
                  Dạng chế phẩm phủ màng
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeQrForm({ ...qrForm, coatType: 'liquid' })
                    }
                    className={`py-2.5 px-2 rounded-xl text-xs font-extrabold border-2 transition ${
                      qrForm.coatType === 'liquid'
                        ? 'bg-[#0284C7] text-white border-[#0284C7]'
                        : 'bg-[#F0F9FF] text-[#0369A1] border-[#7DD3FC]'
                    }`}
                  >
                    Màng lỏng
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeQrForm({ ...qrForm, coatType: 'powder' })
                    }
                    className={`py-2.5 px-2 rounded-xl text-xs font-extrabold border-2 transition ${
                      qrForm.coatType === 'powder'
                        ? 'bg-[#0284C7] text-white border-[#0284C7]'
                        : 'bg-[#F0F9FF] text-[#0369A1] border-[#7DD3FC]'
                    }`}
                  >
                    Màng bột pha
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-extrabold text-[#0369A1] uppercase mb-1.5">
                  Ngày phun Dòng 1
                </label>
                <input
                  type="date"
                  value={qrForm.sprayDate}
                  onChange={(e) =>
                    onChangeQrForm({ ...qrForm, sprayDate: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-[#7DD3FC] bg-[#F0F9FF] px-2.5 py-2.5 text-xs sm:text-sm font-bold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-[#0369A1] uppercase mb-1.5">
                  Ngày thu hoạch
                </label>
                <input
                  type="date"
                  value={qrForm.harvestDate}
                  onChange={(e) =>
                    onChangeQrForm({ ...qrForm, harvestDate: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-[#7DD3FC] bg-[#F0F9FF] px-2.5 py-2.5 text-xs sm:text-sm font-bold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-[#0369A1] uppercase mb-1.5">
                  Ngày phủ màng
                </label>
                <input
                  type="date"
                  value={qrForm.coatDate}
                  onChange={(e) =>
                    onChangeQrForm({ ...qrForm, coatDate: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-[#7DD3FC] bg-[#F0F9FF] px-2.5 py-2.5 text-xs sm:text-sm font-bold text-[#0C4A6E] focus:outline-none focus:border-[#0284C7] focus:bg-white"
                />
              </div>
            </div>

            <div className="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] p-3 flex items-center gap-2.5 text-xs text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
              <span className="break-all line-clamp-2">
                Liên kết nhúng trong QR: <strong className="text-[#0369A1]">{lotUrl}</strong>
              </span>
            </div>
          </div>

          {/* Bản xem trước Canvas Tem in 35x35mm */}
          <div className="lg:col-span-5 flex flex-col items-center bg-[#F0F9FF] rounded-2xl border border-[#7DD3FC] p-4 sm:p-5 space-y-4">
            <div className="text-center">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#0369A1]">
                Tem nhãn in chuẩn vuông 35×35 mm
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Độ phân giải cao 1050×1050 px • Quét chuẩn trên Zalo &amp; iPhone
              </div>
            </div>

            {qrError ? (
              <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                {qrError}
              </div>
            ) : (
              <div className="w-full max-w-[290px] aspect-square bg-white rounded-2xl shadow-md p-2 border border-[#BAE6FD]">
                <canvas
                  ref={canvasRef}
                  className="w-full h-full rounded-xl block"
                />
              </div>
            )}

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="w-full py-3 px-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B2B1E] font-extrabold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-1.5 transition"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Tải ảnh Tem QR (.PNG)</span>
              </button>

              <button
                type="button"
                onClick={() => setShowCertPreview((v) => !v)}
                className="w-full py-3 px-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-extrabold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-1.5 transition"
              >
                <Eye className="w-4 h-4 shrink-0" />
                <span>
                  {showCertPreview ? 'Ẩn Thẻ Chứng nhận' : 'Xem trước Thẻ Chứng nhận'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Xem trước Thẻ Chứng nhận trực tiếp */}
        {showCertPreview && (
          <div className="pt-2">
            <OcopCertificateCard
              lot={qrForm}
              onClose={() => setShowCertPreview(false)}
            />
          </div>
        )}
      </section>
    </div>
  );
}
