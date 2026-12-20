# ALOE-SHIELD KHÁNH HÒA (OCOP XANH)

**Hệ chế phẩm sinh học tuần hoàn Nha đam & Chitosan – Chăm sóc cây trồng & Bảo quản nông sản sạch.**

Ứng dụng Web App (PWA / Single-Page App) chạy hoàn toàn phía trình duyệt (100% Client-side), tối ưu hiển thị ngoài trời nắng trên điện thoại cho nhà vườn Khánh Hòa.

## 04 Phân hệ chính

1. **Chăm sóc thân, lá (Dòng 1):** Tính định lượng pha nhũ tương Gel Nha đam + Dầu Neem + Tinh dầu sả chanh + Xà phòng Kali, tự động khóa ngưỡng an toàn chống cháy lá, lịch phun tiếp theo và mốc thu hoạch an toàn (PHI).
2. **Màng lỏng bao quả (Dòng 2A & Tạo Tem QR OCOP):** Tính dung dịch màng bảo quản pha sẵn, so sánh thời gian tươi thêm, mã hóa dữ liệu lô hàng UTF-8 Base64 URL-safe và xuất tem in chuẩn vuông `35×35 mm` (`.PNG`).
3. **Màng bột bao quả (Dòng 2B – Dry Premix & Bộ Kit):** Tính hoàn nguyên bột cô đặc theo kg quả hoặc lít nước, tự chia tỷ lệ nước sôi / nước mát đạt chuẩn `55–60 °C` không cần nhiệt kế, khuyến nghị bù pH cho nước máy/nước giếng.
4. **Quét QR OCOP:** Quét camera trực tiếp (HTTPS), tra cứu thủ công, 02 mẫu Demo 1 chạm cho Ban Giám khảo và hiển thị Thẻ Chứng nhận Minh bạch khi mở liên kết `?lot=...`.

## Chạy cục bộ & Triển khai

```bash
npm install
npm run dev       # Chạy phát triển cục bộ
npm run test:calc # Kiểm thử toàn bộ công thức & mã hóa Base64
npm run build     # Tạo bản dựng tĩnh trong thư mục dist/
```

## Thông tin liên hệ quản lý sản phẩm & ứng dụng

- **Nguyễn Qúy Bảo** – `0969 799 569` – `baonq@phd.hcmue.edu.vn`
- **Nguyễn Qúy Vinh** – `0794 446 656` – `quyvinh43@gmail.com`
- **Địa chỉ:** Phường Ninh Chử, tỉnh Khánh Hòa.
