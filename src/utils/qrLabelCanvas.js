import QRCode from 'qrcode';

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Vẽ thẻ Tem OCOP chuẩn vuông tỷ lệ in 35x35 mm lên <canvas> độ phân giải cao (1050x1050 px)
 */
export async function renderOcopLabelToCanvas(canvas, { url, lotCode, fruitName }) {
  if (!canvas) return;
  const size = 1050;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Nền trắng tinh khiết chuẩn in tem nhãn
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, size, size);

  // Viền xanh lá OCOP Xanh ngoài cùng
  ctx.strokeStyle = '#1B5E20';
  ctx.lineWidth = 18;
  drawRoundRect(ctx, 22, 22, size - 44, size - 44, 44);
  ctx.stroke();

  // Viền trang trí mỏng bên trong
  ctx.strokeStyle = '#CBE4D3';
  ctx.lineWidth = 4;
  drawRoundRect(ctx, 44, 44, size - 88, size - 88, 32);
  ctx.stroke();

  // Dải Header xanh đậm trên cùng
  ctx.fillStyle = '#1B5E20';
  drawRoundRect(ctx, 56, 56, size - 112, 134, 24);
  ctx.fill();

  // Biểu tượng lá + khiên tối giản góc trái header
  ctx.fillStyle = '#A5D6A7';
  ctx.beginPath();
  ctx.arc(124, 123, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1B5E20';
  ctx.beginPath();
  ctx.moveTo(124, 98);
  ctx.quadraticCurveTo(146, 114, 142, 136);
  ctx.quadraticCurveTo(124, 148, 106, 136);
  ctx.quadraticCurveTo(102, 114, 124, 98);
  ctx.fill();

  // Chữ thương hiệu ALOE-SHIELD
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 44px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('ALOE-SHIELD', 178, 106);

  ctx.fillStyle = '#D7F2DF';
  ctx.font = '600 24px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText('KHÁNH HÒA • TRUY XUẤT SẠCH', 178, 148);

  // Huy hiệu OCOP XANH bên phải header
  ctx.fillStyle = '#F59E0B';
  drawRoundRect(ctx, size - 278, 86, 200, 74, 37);
  ctx.fill();
  ctx.fillStyle = '#1B3A1E';
  ctx.font = '800 26px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OCOP XANH', size - 178, 124);

  // Sinh mã QR độ phân giải cao ra canvas tạm rồi vẽ vào giữa
  const qrSize = 576;
  const qrCanvas = document.createElement('canvas');
  await QRCode.toCanvas(qrCanvas, url, {
    width: qrSize,
    margin: 1,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#143D1B',
      light: '#FFFFFF',
    },
  });

  // Khung trắng nhẹ quanh QR
  const qrX = (size - qrSize) / 2;
  const qrY = 208;
  ctx.fillStyle = '#F4F9F6';
  drawRoundRect(ctx, qrX - 18, qrY - 12, qrSize + 36, qrSize + 24, 24);
  ctx.fill();
  ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);

  // Thanh Mã lô nổi bật
  const lotY = 812;
  ctx.fillStyle = '#E8F3EC';
  drawRoundRect(ctx, 84, lotY, size - 168, 76, 18);
  ctx.fill();

  ctx.fillStyle = '#1B5E20';
  ctx.font = '800 36px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`MÃ LÔ: ${(lotCode || 'KH-OCOP').toUpperCase()}`, size / 2, lotY + 39);

  // Dòng cam kết bắt buộc dưới cùng
  ctx.fillStyle = '#1F2937';
  ctx.font = '700 24px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(
    'Màng sinh học ăn được Chitosan – Nha đam | Cách ly 0 ngày',
    size / 2,
    928
  );

  ctx.fillStyle = '#2E7D4F';
  ctx.font = '600 22px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(
    `${fruitName || 'Nông sản sạch Khánh Hòa'} • Chuẩn in 35×35 mm`,
    size / 2,
    968
  );
}
