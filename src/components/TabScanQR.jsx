import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  CameraOff,
  Search,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  QrCode,
} from 'lucide-react';
import { DEMO_LOTS } from '../data/config.js';
import { decodeLotData } from '../utils/qrCodec.js';
import OcopCertificateCard from './OcopCertificateCard.jsx';

export default function TabScanQR({ scannedLot, onSelectLot }) {
  const [manualInput, setManualInput] = useState('');
  const [manualError, setManualError] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStatus, setCameraStatus] = useState('');
  const [cameraError, setCameraError] = useState('');

  const scannerRef = useRef(null);
  const certRef = useRef(null);

  const stopCamera = async () => {
    if (scannerRef.current) {
      try {
        const state = scannerRef.current.getState?.();
        if (state === 2 || state === 3) {
          await scannerRef.current.stop();
        }
        await scannerRef.current.clear();
      } catch {
        // Bỏ qua lỗi khi dọn dẹp camera đã tắt
      }
      scannerRef.current = null;
    }
    setCameraActive(false);
    setCameraStatus('');
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const handleStartCamera = async () => {
    setCameraError('');
    setManualError('');

    if (
      typeof window !== 'undefined' &&
      !window.isSecureContext &&
      window.location.hostname !== 'localhost' &&
      window.location.hostname !== '127.0.0.1'
    ) {
      setCameraError(
        'Trình duyệt yêu cầu kết nối bảo mật HTTPS để mở camera điện thoại. Bạn vẫn có thể dán đường dẫn mã lô hoặc bấm 2 nút Demo bên dưới.'
      );
      return;
    }

    try {
      setCameraActive(true);
      setCameraStatus('Đang khởi động camera sau...');

      const { Html5Qrcode } = await import('html5-qrcode');
      const scanner = new Html5Qrcode('aloe-qr-reader');
      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 220, height: 220 },
          aspectRatio: 1.0,
        },
        async (decodedText) => {
          const parsed = decodeLotData(decodedText);
          if (parsed) {
            await stopCamera();
            onSelectLot(parsed);
            setTimeout(() => {
              certRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              });
            }, 100);
          } else {
            setCameraStatus(
              'Đã đọc được mã QR nhưng không đúng định dạng tem ALOE-SHIELD (?lot=...). Đang tiếp tục quét...'
            );
          }
        },
        () => {
          // Bỏ qua lỗi từng khung hình chưa thấy QR
        }
      );

      setCameraStatus('Đưa mã QR trên tem ALOE-SHIELD vào khung xanh...');
    } catch (err) {
      await stopCamera();
      const msg = String(err?.message || err || '');
      if (
        msg.toLowerCase().includes('permission') ||
        msg.toLowerCase().includes('notallowed')
      ) {
        setCameraError(
          'Bạn đã từ chối quyền truy cập camera. Hãy cấp quyền Camera cho trình duyệt trong Cài đặt, hoặc dùng ô dán mã lô / 2 nút Demo ở ngay bên dưới.'
        );
      } else if (msg.toLowerCase().includes('notfound')) {
        setCameraError(
          'Thiết bị hiện không có camera khả dụng. Bạn hãy dùng ô dán liên kết mã lô hoặc 2 nút Demo 1 chạm bên dưới.'
        );
      } else {
        setCameraError(
          'Không thể mở camera trực tiếp trên thiết bị này. Vui lòng dùng ô tra cứu thủ công hoặc 2 nút Demo cho Ban Giám khảo bên dưới.'
        );
      }
    }
  };

  const handleManualLookup = (e) => {
    e.preventDefault();
    setManualError('');
    const trimmed = manualInput.trim();
    if (!trimmed) {
      setManualError('Vui lòng dán đường dẫn chứa ?lot=... hoặc chuỗi mã lô đã mã hóa.');
      return;
    }

    // Cho phép tra nhanh theo mã lô Demo nếu người dùng gõ KH-NHO-261205 hoặc KH-XOAI-261210
    const matchedDemo = DEMO_LOTS.find(
      (item) => item.data.lotCode.toUpperCase() === trimmed.toUpperCase()
    );
    if (matchedDemo) {
      onSelectLot(matchedDemo.data);
      setTimeout(() => {
        certRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return;
    }

    const parsed = decodeLotData(trimmed);
    if (!parsed) {
      setManualError(
        'Không giải mã được chuỗi mã lô. Hãy dán đúng đường dẫn có ?lot=... tạo từ Phân hệ 2 hoặc nhập mã lô mẫu (KH-NHO-261205 / KH-XOAI-261210).'
      );
      return;
    }

    onSelectLot(parsed);
    setTimeout(() => {
      certRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleDemoClick = (demoData) => {
    setManualError('');
    onSelectLot(demoData);
    setTimeout(() => {
      certRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <div className="space-y-5">
      {/* Nếu đã có Thẻ Chứng nhận (từ ?lot=... hoặc vừa quét/chọn demo), hiện nổi bật lên trên */}
      {scannedLot && (
        <div ref={certRef} className="scroll-mt-24">
          <OcopCertificateCard
            lot={scannedLot}
            onClose={() => onSelectLot(null)}
          />
        </div>
      )}

      {/* Khối Quét Camera & Tra cứu */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Cột Quét Camera trực tiếp */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#DCE9E0] p-4 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#E8F3EC] text-[#1B5E20] flex items-center justify-center shrink-0">
              <Camera className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#1B5E20] text-white">
                Quét trực tiếp
              </span>
              <h2 className="text-lg font-extrabold text-[#15261B] mt-1">
                Quét mã QR trên tem OCOP
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Tự động mở camera sau trên điện thoại (HTTPS), nhận diện liên kết <code>?lot=...</code> và mở ngay Thẻ Chứng nhận.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F4F9F6] border-2 border-dashed border-[#9FD3B1] p-4 flex flex-col items-center justify-center min-h-[220px] space-y-3">
            <div
              id="aloe-qr-reader"
              className={`w-full max-w-[300px] overflow-hidden rounded-xl ${
                cameraActive ? 'block' : 'hidden'
              }`}
            />

            {!cameraActive && (
              <div className="text-center space-y-2 py-4">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-white border border-[#CBE4D3] flex items-center justify-center text-[#1B5E20] shadow-sm">
                  <QrCode className="w-8 h-8" />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 max-w-xs">
                  Nhấn nút bên dưới để bật camera quét tem ALOE-SHIELD KHÁNH HÒA
                </p>
              </div>
            )}

            {cameraStatus && (
              <p className="text-xs font-bold text-[#1B5E20] text-center">
                {cameraStatus}
              </p>
            )}

            {cameraError && (
              <div className="w-full rounded-xl bg-amber-50 border border-amber-300 p-3 flex items-start gap-2 text-xs text-amber-950 font-medium">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{cameraError}</span>
              </div>
            )}

            {!cameraActive ? (
              <button
                type="button"
                onClick={handleStartCamera}
                className="w-full sm:w-auto py-3 px-6 rounded-xl bg-[#1B5E20] hover:bg-[#144720] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition"
              >
                <Camera className="w-4 h-4" />
                <span>Mở Camera quét QR</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={stopCamera}
                className="w-full sm:w-auto py-2.5 px-5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                <CameraOff className="w-4 h-4" />
                <span>Tắt Camera</span>
              </button>
            )}
          </div>
        </div>

        {/* Cột 2 nút Demo 1 chạm & Tra cứu thủ công */}
        <div className="lg:col-span-6 space-y-5">
          {/* 2 nút Demo 1 chạm cho Ban Giám khảo */}
          <div className="bg-white rounded-2xl border-2 border-[#F59E0B] p-4 sm:p-5 shadow-sm space-y-3.5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <h3 className="text-base font-extrabold text-[#15261B]">
                  Demo 1 chạm dành cho Ban Giám khảo
                </h3>
                <p className="text-xs text-slate-600">
                  Mở ngay hồ sơ truy xuất thực tế đầy đủ tiếng Việt không cần camera
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {DEMO_LOTS.map((demo) => (
                <button
                  key={demo.id}
                  type="button"
                  onClick={() => handleDemoClick(demo.data)}
                  className="text-left rounded-xl p-3.5 bg-[#FAF4E6] hover:bg-[#F5EBD2] border border-[#E5D5B2] transition flex items-center justify-between gap-3 group"
                >
                  <div className="min-w-0">
                    <span className="inline-block text-[11px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#1B5E20] text-white mb-1">
                      {demo.badge}
                    </span>
                    <div className="text-sm sm:text-base font-extrabold text-[#15261B] group-hover:text-[#1B5E20]">
                      {demo.title}
                    </div>
                    <div className="text-xs text-slate-600 font-medium mt-0.5">
                      {demo.subtitle}
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#F59E0B] text-[#1B2B1E] flex items-center justify-center shrink-0 shadow-sm">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Tra cứu thủ công */}
          <form
            onSubmit={handleManualLookup}
            className="bg-white rounded-2xl border border-[#DCE9E0] p-4 sm:p-5 shadow-sm space-y-3"
          >
            <div>
              <h3 className="text-base font-extrabold text-[#1B5E20]">
                Tra cứu thủ công (máy tính không có camera)
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Dán đường dẫn chứa <code>?lot=...</code>, chuỗi mã hóa Base64 hoặc mã lô mẫu (VD: <code>KH-NHO-261205</code>).
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder="Dán link ?lot=... hoặc mã lô tại đây"
                className="flex-1 rounded-xl border-2 border-[#CBE4D3] bg-[#F4F9F6] px-3.5 py-2.5 text-sm font-semibold text-[#15261B] focus:outline-none focus:border-[#1B5E20] focus:bg-white"
              />
              <button
                type="submit"
                className="py-2.5 px-4 rounded-xl bg-[#1B5E20] hover:bg-[#144720] text-white font-extrabold text-sm flex items-center justify-center gap-1.5 whitespace-nowrap transition"
              >
                <Search className="w-4 h-4" />
                <span>Tra cứu</span>
              </button>
            </div>

            {manualError && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-800 font-medium">
                {manualError}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
