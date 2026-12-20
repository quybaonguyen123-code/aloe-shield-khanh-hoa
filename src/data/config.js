export const PRICING = {
  line1_bottle1L_per_ml: 130, // 130.000đ / 1000ml (B2C)
  line1_can5L_per_ml: 110,    // 550.000đ / 5000ml (B2B)
  line2_liquid_per_L: 60000,  // 60.000đ / 1 lít dung dịch màng sẵn
  line2_powder_per_g: 3000    // 3.000đ / 1 gam bột cô đặc (60.000đ / gói 20g)
};

export const CROPS_LINE1 = {
  nho: {
    name: "Nho (Đỏ / Xanh / Ngón tay)",
    group: "Đặc sản Khánh Hòa",
    baseRate: 10, maxRate: 16, intervalDays: 7, phiDays: 2,
    pests: "Bọ trĩ, nhện đỏ, rệp sáp, phấn trắng",
    note: "Không phun khi chùm đang nở hoa rộ; chỉ phun chiều mát (<32°C) tránh sém vỏ quả non."
  },
  tao: {
    name: "Táo xanh (Táo gió / Táo bom)",
    group: "Đặc sản Khánh Hòa",
    baseRate: 10, maxRate: 16, intervalDays: 7, phiDays: 2,
    pests: "Ruồi vàng, nhện đỏ, rệp sáp, sâu ăn lá",
    note: "Phun kỹ mặt dưới lá và quanh tán quả; kết hợp bẫy dính vàng tăng hiệu quả đuổi ruồi vàng."
  },
  mang_tay: {
    name: "Măng tây xanh",
    group: "Đặc sản Khánh Hòa",
    baseRate: 8, maxRate: 12, intervalDays: 7, phiDays: 1,
    pests: "Bọ trĩ, sâu xanh da láng, rệp mềm",
    note: "Phun ngay sau đợt cắt sáng hoặc chiều mát, rửa sạch trước khi dùng."
  },
  xoai: {
    name: "Xoài (Xoài Úc Cam Lâm / Xoài cát)",
    group: "Đặc sản Khánh Hòa",
    baseRate: 12, maxRate: 16, intervalDays: 10, phiDays: 2,
    pests: "Rầy bông xoài, bọ trĩ, rệp sáp, ruồi đục quả",
    note: "Phun giai đoạn lộc non và sau đậu quả non; giảm 30% liều nếu đang bung hoa."
  },
  buoi_saurieng: {
    name: "Bưởi da xanh / Sầu riêng (Khánh Vĩnh, Khánh Sơn)",
    group: "Đặc sản Khánh Hòa",
    baseRate: 12, maxRate: 16, intervalDays: 10, phiDays: 2,
    pests: "Rệp sáp, nhện đỏ, sâu vẽ bùa, rầy nhảy",
    note: "Lá dày, tán rộng: phun ướt đẫm mặt dưới lá và kẽ cành nơi rệp sáp trú ẩn."
  },
  rau_an_la: {
    name: "Rau ăn lá (Cải, xà lách, rau muống, mồng tơi)",
    group: "Rau sạch tại nhà",
    baseRate: 6, maxRate: 10, intervalDays: 6, phiDays: 1,
    pests: "Bọ nhảy, rầy mềm, sâu tơ, sâu xanh",
    note: "Lá non nhạy cảm, tuyệt đối không vượt quá 10 ml/lít; phun sương mịn sau 16h30."
  },
  rau_an_qua: {
    name: "Rau ăn quả sân thượng (Cà chua, ớt, dưa leo, đậu bắp)",
    group: "Rau sạch tại nhà",
    baseRate: 8, maxRate: 12, intervalDays: 7, phiDays: 1,
    pests: "Bọ phấn trắng, nhện đỏ, bọ trĩ, rệp",
    note: "Xoay vòi xịt phun hất từ mặt dưới lá lên trên."
  },
  hoa_kieng: {
    name: "Hoa hồng, Hoa lan & Cây cảnh",
    group: "Nông nghiệp đô thị",
    baseRate: 8, maxRate: 12, intervalDays: 6, phiDays: 0,
    pests: "Bọ trĩ xoăn đọt, nhện đỏ, rệp vảy",
    note: "Không mùi độc hại, an toàn cho nhà có trẻ nhỏ và thú cưng; tránh xịt trực tiếp cánh hoa nở."
  }
};

export const CONDITIONS_LINE1 = {
  sensitive: { label: "Cây con / Đang ra hoa", sub: "Nhạy cảm (×0.7 liều)", doseMult: 0.7, dayMult: 1.0, cap: 8 },
  prevent:   { label: "Khỏe mạnh – Phun phòng", sub: "Định kỳ chuẩn (×1.0)", doseMult: 1.0, dayMult: 1.0, cap: 12 },
  mild:      { label: "Chớm có sâu hại (nhẹ)", sub: "Tăng cường (×1.3)", doseMult: 1.3, dayMult: 0.7, cap: 15 },
  severe:    { label: "Sâu hại nhiều / Mùa mưa", sub: "Xử lý mạnh (×1.5)", doseMult: 1.5, dayMult: 0.5, cap: 16 }
};

export const FRUITS_LINE2 = {
  nho: {
    name: "Nho tươi (nguyên chùm)",
    shortCode: "NHO",
    defaultCropLine1: "nho",
    phiDays: 2,
    formulaLabel: "0,5% Chitosan – 0,5% Gelatin – 25% Nha đam",
    kgPerL: 18, powderPerL: 20, dipSec: 60, dryMin: 25,
    shelfControl: 3, shelfCoated: 7,
    benefitNote: "Giữ xanh cuống, giảm rụng quả và chống teo tóp."
  },
  tao: {
    name: "Táo xanh (Táo gió / Táo bom)",
    shortCode: "TAO",
    defaultCropLine1: "tao",
    phiDays: 2,
    formulaLabel: "0,8% Chitosan – 0,5% Gelatin – 25% Nha đam",
    kgPerL: 24, powderPerL: 24, dipSec: 90, dryMin: 20,
    shelfControl: 5, shelfCoated: 11,
    benefitNote: "Giữ độ giòn ngọt, chống nhăn vỏ trên lớp sáp trơn."
  },
  xoai: {
    name: "Xoài tươi (Xoài Úc / Xoài cát)",
    shortCode: "XOAI",
    defaultCropLine1: "xoai",
    phiDays: 2,
    formulaLabel: "1,0% Chitosan – 0,5% Gelatin – 25% Nha đam",
    kgPerL: 30, powderPerL: 26, dipSec: 90, dryMin: 20,
    shelfControl: 5, shelfCoated: 12,
    benefitNote: "Tăng cường Chitosan ức chế nấm thán thư đen vỏ."
  },
  buoi: {
    name: "Bưởi da xanh",
    shortCode: "BUOI",
    defaultCropLine1: "buoi_saurieng",
    phiDays: 2,
    formulaLabel: "1,0% Chitosan – 0,8% Gelatin – 20% Nha đam",
    kgPerL: 35, powderPerL: 30, dipSec: 60, dryMin: 20,
    shelfControl: 12, shelfCoated: 25,
    benefitNote: "Màng dẻo khóa ẩm mạnh, chống héo vỏ bảo quản dài ngày."
  },
  cachua: {
    name: "Cà chua / Ớt sạch",
    shortCode: "CACHUA",
    defaultCropLine1: "rau_an_qua",
    phiDays: 1,
    formulaLabel: "0,5% Chitosan – 0,5% Gelatin – 20% Nha đam",
    kgPerL: 25, powderPerL: 20, dipSec: 45, dryMin: 15,
    shelfControl: 4, shelfCoated: 8,
    benefitNote: "Màng mỏng thoáng khí, giảm mềm nhũn sau thu hoạch."
  }
};

export const CROP_TO_FRUIT_MAP = {
  nho: "nho",
  tao: "tao",
  xoai: "xoai",
  buoi_saurieng: "buoi",
  rau_an_qua: "cachua",
  mang_tay: "cachua",
  rau_an_la: "cachua",
  hoa_kieng: "nho"
};

export const CROP_GROUPS_ORDER = [
  "Đặc sản Khánh Hòa",
  "Rau sạch tại nhà",
  "Nông nghiệp đô thị"
];

export const DEMO_LOTS = [
  {
    id: "demo-nho",
    badge: "Demo 1 • Bột cô đặc",
    title: "Nho Xanh Thái An – Khánh Hòa",
    subtitle: "Lô KH-NHO-261205 • Đạt chuẩn cách ly 100%",
    data: {
      lotCode: "KH-NHO-261205",
      farmName: "HTX Nông sản Sạch Thái An – Khánh Hòa",
      address: "Thôn Thái An, Xã Vĩnh Hải, Tỉnh Khánh Hòa",
      fruitKey: "nho",
      cropLine1Key: "nho",
      packSpec: "Thùng carton thoáng khí 5 kg (nguyên chùm)",
      sprayDate: "2026-12-01",
      harvestDate: "2026-12-05",
      coatDate: "2026-12-05",
      coatType: "powder"
    }
  },
  {
    id: "demo-xoai",
    badge: "Demo 2 • OCOP 4 Sao",
    title: "Xoài Úc Cam Lâm – OCOP 4 Sao",
    subtitle: "Lô KH-XOAI-261210 • Giữ tươi 12 ngày thường",
    data: {
      lotCode: "KH-XOAI-261210",
      farmName: "Nhà vườn Xoài Úc Cam Hải Tây – Cam Lâm",
      address: "Xã Cam Hải Tây, Huyện Cam Lâm, Tỉnh Khánh Hòa",
      fruitKey: "xoai",
      cropLine1Key: "xoai",
      packSpec: "Hộp quà OCOP 4 Sao – 6 kg (lót xốp lưới)",
      sprayDate: "2026-12-05",
      harvestDate: "2026-12-10",
      coatDate: "2026-12-10",
      coatType: "liquid"
    }
  }
];
