import {
  calculateLine1,
  calculateLine2Liquid,
  calculateLine2Powder,
} from '../src/utils/calculations.js';
import { encodeLotData, decodeLotData } from '../src/utils/qrCodec.js';
import { formatVND } from '../src/utils/formatters.js';

function assertEqual(actual, expected, label) {
  if (actual !== expected) {
    throw new Error(`[FAIL] ${label}: nhận được "${actual}", kỳ vọng "${expected}"`);
  }
  console.log(`[PASS] ${label}: ${actual}`);
}

// Kiểm thử 1: Nho + Phun phòng + 16 L + Can 5 L
const res1 = calculateLine1({
  cropKey: 'nho',
  conditionKey: 'prevent',
  tankLiters: 16,
  packageType: 'can5L',
  sprayDate: '2026-12-20',
});

assertEqual(res1.actualRate, 10, 'Dòng 1 - Tỷ lệ pha Nho phòng (ml/L)');
assertEqual(res1.productMl, 160, 'Dòng 1 - Thể tích chế phẩm (ml)');
assertEqual(res1.waterLiters, 15.84, 'Dòng 1 - Lượng nước sạch (L)');
assertEqual(res1.tankCost, 17600, 'Dòng 1 - Chi phí mỗi bình (VNĐ)');
assertEqual(res1.saoCost, 52800, 'Dòng 1 - Chi phí 1 sào 48L (VNĐ)');
assertEqual(formatVND(res1.tankCost), '17.600 đ', 'Định dạng tiền tệ VNĐ 17.600 đ');
assertEqual(formatVND(res1.saoCost), '52.800 đ', 'Định dạng tiền tệ VNĐ 52.800 đ');

// Kiểm thử khóa ngưỡng an toàn (Rau ăn lá + Sâu hại nhiều: 6*1.5=9 <= 10; Xoài + Sâu hại nhiều: 12*1.5=18 -> khóa 16)
const resCap = calculateLine1({
  cropKey: 'xoai',
  conditionKey: 'severe',
  tankLiters: 16,
  packageType: 'can5L',
  sprayDate: '2026-12-20',
});
assertEqual(resCap.actualRate, 16, 'Dòng 1 - Khóa trần Xoài sâu hại nhiều (18 -> 16 ml/L)');
assertEqual(resCap.isCapped, true, 'Dòng 1 - Cờ isCapped bật khi khóa ngưỡng');

// Kiểm thử 2: 50 kg Nho tươi (Bột cô đặc 100%)
const res2 = calculateLine2Powder({
  mode: 'powder100',
  inputDirection: 'byWeight',
  fruitKey: 'nho',
  weightKg: 50,
  waterSource: 'ro',
});

assertEqual(res2.solutionL, 3.5, 'Dòng 2B - Thể tích dung dịch (L)');
assertEqual(res2.powderGrams, 70, 'Dòng 2B - Khối lượng bột (g)');
assertEqual(res2.packs20g, 3.5, 'Dòng 2B - Số gói 20g');
assertEqual(res2.scoops10g, 7, 'Dòng 2B - Số muỗng 10g');
assertEqual(res2.warmWaterMl, 875, 'Dòng 2B - Nước ấm 55-60°C (ml)');
assertEqual(res2.boilingWaterMl, 350, 'Dòng 2B - Nước sôi 100°C (ml)');
assertEqual(res2.coolMixWarmMl, 525, 'Dòng 2B - Nước mát pha ấm (ml)');
assertEqual(res2.coldTopUpMl, 2625, 'Dòng 2B - Nước nguội hạ nhiệt (ml)');
assertEqual(res2.batchCost, 210000, 'Dòng 2B - Tổng chi phí lô (VNĐ)');
assertEqual(res2.costPerKg, 4200, 'Dòng 2B - Chi phí / 1 kg (VNĐ/kg)');

// Kiểm thử 2A: Màng dung dịch 50 kg Nho
const res2A = calculateLine2Liquid({ fruitKey: 'nho', weightKg: 50 });
assertEqual(res2A.solutionL, 3.5, 'Dòng 2A - Thể tích màng dung dịch 50kg Nho (L)');
assertEqual(res2A.batchCost, 210000, 'Dòng 2A - Chi phí lô màng dung dịch (VNĐ)');
assertEqual(res2A.costPerKg, 4200, 'Dòng 2A - Chi phí / kg màng dung dịch (VNĐ/kg)');

// Kiểm thử 3: Mã hóa / Giải mã UTF-8 Base64 URL-safe tiếng Việt có dấu
const sampleLot = {
  lotCode: 'KH-NHO-261220',
  farmName: 'HTX Nho Xanh Thái An – Khánh Hòa',
  address: 'Xã Vĩnh Hải, Ninh Hải – Khánh Hòa',
  fruitKey: 'nho',
  cropLine1Key: 'nho',
  packSpec: 'Thùng 5 kg nguyên chùm',
  sprayDate: '2026-12-15',
  harvestDate: '2026-12-20',
  coatDate: '2026-12-20',
  coatType: 'powder',
};

const encoded = encodeLotData(sampleLot);
if (/[+/=]/.test(encoded)) {
  throw new Error(`[FAIL] Chuỗi Base64 không URL-safe: ${encoded}`);
}
const decoded = decodeLotData(`https://example.github.io/aloe-shield/?lot=${encoded}`);
assertEqual(decoded.lotCode, sampleLot.lotCode, 'Base64 UTF-8 - Mã lô');
assertEqual(decoded.farmName, sampleLot.farmName, 'Base64 UTF-8 - Tên nhà vườn tiếng Việt có dấu');
assertEqual(decoded.address, sampleLot.address, 'Base64 UTF-8 - Địa chỉ tiếng Việt có dấu');
assertEqual(decoded.coatType, 'powder', 'Base64 UTF-8 - Dạng chế phẩm');

console.log('\nTẤT CẢ CÁC BÀI KIỂM THỬ THUẬT TOÁN & MÃ HÓA ĐỀU ĐẠT 100%!');
