import React, { useEffect, useRef, useState } from 'react';
import {
  Sprout,
  Droplets,
  Package,
  QrCode,
  ShieldCheck,
  Leaf,
  CheckCircle2,
  Sparkles,
  Sun,
  Phone,
  Mail,
  MapPin,
  User,
} from 'lucide-react';
import { CROP_TO_FRUIT_MAP, FRUITS_LINE2 } from './data/config.js';
import {
  addDaysISO,
  generateLotCode,
  getTodayISO,
} from './utils/formatters.js';
import { decodeLotData } from './utils/qrCodec.js';
import TabLine1Spray from './components/TabLine1Spray.jsx';
import TabLine2LiquidAndQR from './components/TabLine2LiquidAndQR.jsx';
import TabLine2Powder from './components/TabLine2Powder.jsx';
import TabScanQR from './components/TabScanQR.jsx';

const TABS = [
  {
    id: 'line1',
    desktopLabel: 'Chăm sóc thân, lá',
    desktopSub: 'Dòng 1 • Chế phẩm phun',
    mobileLabel: 'Thân, lá',
    icon: Sprout,
    theme: {
      pageBg: 'bg-[#ECFDF3]',
      topBarBg: 'bg-[#15803D]',
      heroBg: 'bg-gradient-to-br from-[#DCFCE7] via-[#ECFDF3] to-[#F0FDF4] border-[#BBF7D0]',
      headerBorder: 'border-[#BBF7D0]',
      desktopActive: 'text-[#166534] bg-[#DCFCE7] ring-1 ring-[#86EFAC]',
      desktopIndicator: 'bg-[#16A34A]',
      mobileActive: 'bg-[#DCFCE7] text-[#166534]',
      stripBg: 'bg-[#DCFCE7] border-[#86EFAC] text-[#14532D]',
      stripBadge: 'bg-[#16A34A] text-white',
    },
  },
  {
    id: 'line2a',
    desktopLabel: 'Màng lỏng bao quả',
    desktopSub: 'Dòng 2A • Dung dịch & Tem QR',
    mobileLabel: 'Màng lỏng',
    icon: Droplets,
    theme: {
      pageBg: 'bg-[#EFF8FF]',
      topBarBg: 'bg-[#0369A1]',
      heroBg: 'bg-gradient-to-br from-[#E0F2FE] via-[#EFF8FF] to-[#F0F9FF] border-[#BAE6FD]',
      headerBorder: 'border-[#BAE6FD]',
      desktopActive: 'text-[#075985] bg-[#E0F2FE] ring-1 ring-[#7DD3FC]',
      desktopIndicator: 'bg-[#0284C7]',
      mobileActive: 'bg-[#E0F2FE] text-[#075985]',
      stripBg: 'bg-[#E0F2FE] border-[#7DD3FC] text-[#0C4A6E]',
      stripBadge: 'bg-[#0284C7] text-white',
    },
  },
  {
    id: 'line2b',
    desktopLabel: 'Màng bột bao quả',
    desktopSub: 'Dòng 2B • Premix & Bộ Kit',
    mobileLabel: 'Màng bột',
    icon: Package,
    theme: {
      pageBg: 'bg-[#EEF6FF]',
      topBarBg: 'bg-[#0369A1]',
      heroBg: 'bg-gradient-to-br from-[#DBEAFE] via-[#EFF8FF] to-[#E0F2FE] border-[#93C5FD]',
      headerBorder: 'border-[#BAE6FD]',
      desktopActive: 'text-[#075985] bg-[#E0F2FE] ring-1 ring-[#7DD3FC]',
      desktopIndicator: 'bg-[#0284C7]',
      mobileActive: 'bg-[#E0F2FE] text-[#075985]',
      stripBg: 'bg-[#E0F2FE] border-[#7DD3FC] text-[#0C4A6E]',
      stripBadge: 'bg-[#0284C7] text-white',
    },
  },
  {
    id: 'scan',
    desktopLabel: 'Quét QR OCOP',
    desktopSub: 'Truy xuất minh bạch',
    mobileLabel: 'Quét QR',
    icon: QrCode,
    theme: {
      pageBg: 'bg-[#FAF4E6]',
      topBarBg: 'bg-[#1B5E20]',
      heroBg: 'bg-gradient-to-br from-[#F4F9F6] via-[#FAF4E6] to-[#EFE6D2] border-[#E5DAC2]',
      headerBorder: 'border-[#DCE9E0]',
      desktopActive: 'text-[#1B5E20] bg-[#E8F3EC] ring-1 ring-[#9FD3B1]',
      desktopIndicator: 'bg-[#1B5E20]',
      mobileActive: 'bg-[#E8F3EC] text-[#1B5E20]',
      stripBg: 'bg-[#E8F3EC] border-[#9FD3B1] text-[#144720]',
      stripBadge: 'bg-[#1B5E20] text-white',
    },
  },
];

export default function App() {
  const today = getTodayISO();
  const [activeTab, setActiveTab] = useState('line1');
  const [toastMsg, setToastMsg] = useState('');
  const qrSectionRef = useRef(null);

  const currentTabConfig = TABS.find((t) => t.id === activeTab) || TABS[0];
  const theme = currentTabConfig.theme;

  // State Phân hệ 1 (Mặc định đúng bộ test chuẩn: Nho + Phun phòng + 16L + Can 5L)
  const [line1State, setLine1State] = useState({
    cropKey: 'nho',
    conditionKey: 'prevent',
    tankLiters: 16,
    packageType: 'can5L',
    sprayDate: today,
  });

  // State Phân hệ 2A
  const [line2LiquidState, setLine2LiquidState] = useState({
    fruitKey: 'nho',
    weightKg: 50,
  });

  // State Phân hệ 2B (Form Tạo Tem QR OCOP)
  const [qrForm, setQrForm] = useState({
    lotCode: generateLotCode('NHO', today),
    farmName: 'HTX Nông sản Sạch Thái An – Khánh Hòa',
    address: 'Phường Ninh Chử, tỉnh Khánh Hòa',
    fruitKey: 'nho',
    cropLine1Key: 'nho',
    packSpec: 'Thùng carton thoáng khí 5 kg',
    sprayDate: addDaysISO(today, -4),
    harvestDate: today,
    coatDate: today,
    coatType: 'liquid',
  });

  // State Phân hệ 3 (Mặc định đúng bộ test chuẩn: 50 kg Nho tươi, Bột 100%, nước RO)
  const [line2PowderState, setLine2PowderState] = useState({
    mode: 'powder100',
    inputDirection: 'byWeight',
    fruitKey: 'nho',
    weightKg: 50,
    targetLiters: 3.5,
    customPowderPerL: 20,
    waterSource: 'ro',
  });

  // State Phân hệ 4 (Thẻ chứng nhận đang mở)
  const [scannedLot, setScannedLot] = useState(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 4000);
  };

  // Tự động nhận diện tham số ?lot=... khi mở đường dẫn từ QR
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const lotParam = params.get('lot');
    if (lotParam) {
      const decoded = decodeLotData(lotParam);
      if (decoded) {
        setScannedLot(decoded);
        setActiveTab('scan');
      }
    }
  }, []);

  // Chuyển từ Phân hệ 1 -> Form Tạo Tem QR (Phân hệ 2)
  const handleTransferLine1ToOcop = (l1) => {
    const mappedFruitKey = CROP_TO_FRUIT_MAP[l1.cropKey] || 'nho';
    const fruit = FRUITS_LINE2[mappedFruitKey] || FRUITS_LINE2.nho;
    const harvestDate = getTodayISO();

    setQrForm((prev) => ({
      ...prev,
      fruitKey: mappedFruitKey,
      cropLine1Key: l1.cropKey,
      sprayDate: l1.sprayDate || prev.sprayDate,
      harvestDate,
      coatDate: harvestDate,
      lotCode: generateLotCode(fruit.shortCode, harvestDate),
    }));

    setActiveTab('line2a');
    showToast('Đã chuyển tên cây & ngày phun sang Màng lỏng bao quả (Tạo Tem QR OCOP)!');
    setTimeout(() => {
      qrSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  // Chuyển từ Phân hệ 3 -> Form Tạo Tem QR (Phân hệ 2)
  const handleTransferPowderToQr = ({ fruitKey, effectiveWeightKg }) => {
    const fruit = FRUITS_LINE2[fruitKey] || FRUITS_LINE2.nho;
    const coatDate = getTodayISO();

    setQrForm((prev) => ({
      ...prev,
      fruitKey,
      cropLine1Key: fruit.defaultCropLine1,
      coatType: 'powder',
      coatDate,
      harvestDate: prev.harvestDate || coatDate,
      lotCode: generateLotCode(fruit.shortCode, coatDate),
      packSpec:
        effectiveWeightKg > 0
          ? `Lô phủ màng ${effectiveWeightKg} kg (Màng bột bao quả 2B)`
          : prev.packSpec,
    }));

    setActiveTab('line2a');
    showToast('Đã đồng bộ mẻ pha Màng bột bao quả sang Form Tạo Tem QR OCOP!');
    setTimeout(() => {
      qrSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  const CurrentTabIcon = currentTabConfig.icon;

  return (
    <div
      className={`min-h-screen flex flex-col text-[#15261B] pb-safe-nav md:pb-0 transition-colors duration-300 ${theme.pageBg}`}
    >
      {/* Dải thông báo trên cùng đổi sắc nhẹ theo phân hệ */}
      <div
        className={`${theme.topBarBg} text-white text-[11px] sm:text-xs font-medium py-1.5 px-3 transition-colors duration-300`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <span className="truncate">
            🌿 100% Sinh học tuần hoàn • Nha đam &amp; Chitosan Khánh Hòa
          </span>
          <span className="hidden sm:inline whitespace-nowrap text-white/90 font-semibold">
            Không hóa chất tổng hợp • Cách ly 0 ngày sau phủ màng
          </span>
        </div>
      </div>

      {/* Header trắng cố định – chống cắt/tràn chữ ở mọi độ rộng màn hình */}
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur border-b shadow-sm transition-colors duration-300 ${theme.headerBorder}`}
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 min-h-[64px] flex items-center justify-between gap-4">
          {/* Logo & Tên thương hiệu luôn hiển thị đầy đủ 100% */}
          <button
            type="button"
            onClick={() => setActiveTab('line1')}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B5E20] to-[#2E7D4F] text-white flex items-center justify-center shadow-sm shrink-0">
              <Leaf className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-extrabold text-[13px] sm:text-base tracking-tight text-[#1B5E20] leading-tight whitespace-nowrap">
                  ALOE-SHIELD KHÁNH HÒA
                </span>
                <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#F59E0B] text-[#1B2B1E] whitespace-nowrap shrink-0">
                  <ShieldCheck className="w-3 h-3 shrink-0" />
                  OCOP XANH
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium leading-tight mt-0.5 whitespace-nowrap">
                Nha đam &amp; Chitosan • Nông sản sạch Khánh Hòa
              </p>
            </div>
          </button>

          {/* Thanh điều hướng ngang trên Desktop rộng (xl: >= 1280px) để tuyệt đối không đè lên logo */}
          <nav
            aria-label="Điều hướng phân hệ"
            className="hidden xl:flex items-center gap-1.5 shrink-0"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition whitespace-nowrap ${
                    isActive
                      ? tab.theme.desktopActive
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.desktopLabel}</span>
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full ${tab.theme.desktopIndicator}`}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Hàng tab ngang gọn gàng trên Tablet (md -> lg: 768px đến 1279px) ngay dưới thanh logo, không bao giờ đè chữ */}
        <div className="hidden md:block xl:hidden border-t border-slate-100 bg-white/95">
          <nav
            aria-label="Điều hướng phân hệ máy tính bảng"
            className="max-w-6xl mx-auto px-4 py-1.5 grid grid-cols-4 gap-2"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative py-2 px-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
                    isActive
                      ? tab.theme.desktopActive
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.desktopLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Hero Banner gọn gàng đổi tông màu đồng bộ theo phân hệ đang chọn */}
      <section
        className={`relative border-b overflow-hidden transition-colors duration-300 ${theme.heroBg}`}
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
            <div className="md:col-span-7 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#1B5E20]">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Nông nghiệp xanh tuần hoàn Khánh Hòa</span>
              </div>
              <h1 className="font-serif text-xl sm:text-3xl font-black text-[#1B5E20] leading-snug">
                Chăm Sóc Cây Sạch. Bảo Quản Xanh.
              </h1>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-2xl">
                Hệ chế phẩm sinh học tuần hoàn <strong>Nha đam &amp; Chitosan</strong> – Chăm sóc cây trồng &amp; Bảo quản nông sản sạch. Tính định lượng chuẩn xác ngoài vườn và xuất Tem QR truy xuất OCOP 100% không cần máy chủ.
              </p>

              {/* Dải nhận diện phân hệ đang hoạt động */}
              <div
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-extrabold ${theme.stripBg}`}
              >
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] ${theme.stripBadge}`}
                >
                  <CurrentTabIcon className="w-3.5 h-3.5 shrink-0" />
                  Đang mở
                </span>
                <span>
                  {currentTabConfig.desktopLabel} ({currentTabConfig.desktopSub})
                </span>
              </div>

              {/* Dải 3 điểm nổi bật gọn */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5 text-xs font-bold text-[#1B5E20]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D4F] shrink-0" />
                  100% Sinh học sạch
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-amber-600 shrink-0" />
                  Tối ưu ngoài trời nắng
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#2E7D4F] shrink-0" />
                  Tem QR OCOP 35×35 mm
                </span>
              </div>
            </div>

            {/* Ảnh nông sản sạch Nha đam – Nho – Xoài trên tablet/desktop */}
            <div className="hidden md:block md:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border-2 border-white shadow-md aspect-[16/10] bg-[#E8F3EC]">
                <img
                  src="./hero-aloe-khanhhoa.jpg"
                  alt="Nha đam tươi, nho xanh, táo xanh và xoài Úc Cam Lâm Khánh Hòa"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2.5 right-2.5 bg-[#1B5E20]/90 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow">
                  100% ORGANIC BIO
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Toast thông báo đồng bộ giữa các phân hệ */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md">
          <div className="rounded-xl bg-[#1B5E20] text-white px-4 py-3 shadow-lg border border-emerald-400/40 flex items-center gap-2.5 text-xs sm:text-sm font-bold">
            <CheckCircle2 className="w-5 h-5 text-[#F59E0B] shrink-0" />
            <span>{toastMsg}</span>
          </div>
        </div>
      )}

      {/* Vùng nội dung chính của 4 Phân hệ */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-7">
        {activeTab === 'line1' && (
          <TabLine1Spray
            state={line1State}
            onChangeState={setLine1State}
            onTransferToOcop={handleTransferLine1ToOcop}
          />
        )}

        {activeTab === 'line2a' && (
          <TabLine2LiquidAndQR
            liquidState={line2LiquidState}
            onChangeLiquidState={setLine2LiquidState}
            qrForm={qrForm}
            onChangeQrForm={setQrForm}
            qrSectionRef={qrSectionRef}
          />
        )}

        {activeTab === 'line2b' && (
          <TabLine2Powder
            state={line2PowderState}
            onChangeState={setLine2PowderState}
            onTransferToQr={handleTransferPowderToQr}
          />
        )}

        {activeTab === 'scan' && (
          <TabScanQR
            scannedLot={scannedLot}
            onSelectLot={setScannedLot}
          />
        )}
      </main>

      {/* Footer xanh rừng đậm kèm đầy đủ thông tin liên hệ quản lý sản phẩm & web */}
      <footer className="bg-[#16421B] text-emerald-100 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-12 gap-6 text-xs sm:text-sm">
          {/* Cột 1: Giới thiệu dự án */}
          <div className="md:col-span-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#2E7D4F] text-white flex items-center justify-center shrink-0">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-white text-base">
                ALOE-SHIELD KHÁNH HÒA
              </span>
            </div>
            <p className="text-emerald-200/90 leading-relaxed text-xs">
              Hệ chế phẩm sinh học tuần hoàn Nha đam &amp; Chitosan – Chăm sóc cây trồng &amp; Bảo quản nông sản sạch chuẩn OCOP Xanh.
            </p>
            <p className="text-emerald-300/85 leading-relaxed text-xs">
              Vận hành 100% phía trình duyệt (Client-side PWA), tối ưu hiển thị ngoài trời nắng, hỗ trợ xuất tem QR OCOP không cần máy chủ.
            </p>
          </div>

          {/* Cột 2: 4 Phân hệ ứng dụng */}
          <div className="md:col-span-3 space-y-2">
            <div className="font-extrabold text-white uppercase text-xs tracking-wider">
              4 Phân hệ ứng dụng
            </div>
            <ul className="space-y-1.5 text-xs text-emerald-200">
              {TABS.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab(t.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#F59E0B] transition text-left"
                  >
                    • {t.desktopLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 3: Thông tin liên hệ người quản lý sản phẩm & web */}
          <div className="md:col-span-5 space-y-3">
            <div className="font-extrabold text-white uppercase text-xs tracking-wider">
              Liên hệ quản lý sản phẩm &amp; Ứng dụng
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="rounded-xl bg-white/10 border border-white/15 p-3 space-y-1">
                <div className="flex items-center gap-1.5 font-extrabold text-white">
                  <User className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  <span>Nguyễn Qúy Bảo</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-emerald-100">
                  <a
                    href="tel:0969799569"
                    className="inline-flex items-center gap-1 hover:text-[#F59E0B] transition whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>0969 799 569</span>
                  </a>
                  <a
                    href="mailto:baonq@phd.hcmue.edu.vn"
                    className="inline-flex items-center gap-1 hover:text-[#F59E0B] transition break-all"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>baonq@phd.hcmue.edu.vn</span>
                  </a>
                </div>
              </div>

              <div className="rounded-xl bg-white/10 border border-white/15 p-3 space-y-1">
                <div className="flex items-center gap-1.5 font-extrabold text-white">
                  <User className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  <span>Nguyễn Qúy Vinh</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-emerald-100">
                  <a
                    href="tel:0794446656"
                    className="inline-flex items-center gap-1 hover:text-[#F59E0B] transition whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>0794 446 656</span>
                  </a>
                  <a
                    href="mailto:quyvinh43@gmail.com"
                    className="inline-flex items-center gap-1 hover:text-[#F59E0B] transition break-all"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>quyvinh43@gmail.com</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2 text-emerald-100 pt-0.5">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Địa chỉ:</strong> Phường Ninh Chử, tỉnh Khánh Hòa.
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-3 px-4 text-center text-[11px] text-emerald-300/80">
          © 2026 ALOE-SHIELD KHÁNH HÒA • OCOP XANH
        </div>
      </footer>

      {/* Bottom Navigation Bar cố định trên Mobile (4 nút gọn gàng, đổi màu theo phân hệ đang chọn) */}
      <nav
        aria-label="Điều hướng di động"
        className={`md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-t-2 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] bottom-nav-safe ${theme.headerBorder}`}
      >
        <div className="grid grid-cols-4 gap-0.5 px-1.5 py-1.5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition min-w-0 ${
                  isActive
                    ? tab.theme.mobileActive
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isActive ? 'stroke-[2.5]' : 'stroke-[2]'
                  }`}
                />
                <span
                  className={`text-[10px] leading-tight mt-1 truncate max-w-full ${
                    isActive ? 'font-extrabold' : 'font-semibold'
                  }`}
                >
                  {tab.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
