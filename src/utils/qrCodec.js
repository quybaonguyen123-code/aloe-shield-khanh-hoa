/**
 * Mã hóa / Giải mã UTF-8 Base64 URL-safe (+ -> -, / -> _, bỏ =)
 * Đảm bảo chuỗi URL QR ngắn gọn, không lỗi tiếng Việt có dấu trên Zalo / Camera iPhone.
 */
export function encodeLotData(lot) {
  const compact = {
    l: (lot.lotCode || '').trim(),
    f: (lot.farmName || '').trim(),
    a: (lot.address || '').trim(),
    c: lot.fruitKey || 'nho',
    cr: lot.cropLine1Key || '',
    p: (lot.packSpec || '').trim(),
    s: lot.sprayDate || '',
    h: lot.harvestDate || '',
    m: lot.coatDate || '',
    t: lot.coatType === 'powder' ? 'p' : 'l',
  };

  const jsonStr = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(jsonStr);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary);
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeLotData(rawInput) {
  if (!rawInput || typeof rawInput !== 'string') return null;

  let token = rawInput.trim();
  // Nếu người dùng dán cả URL chứa ?lot=... hoặc #...
  try {
    if (token.includes('lot=')) {
      const idx = token.indexOf('lot=');
      const after = token.slice(idx + 4);
      token = after.split('&')[0].split('#')[0];
      token = decodeURIComponent(token);
    }
  } catch {
    // Giữ nguyên token nếu không parse được URI
  }

  if (!token) return null;

  try {
    let base64 = token.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4 !== 0) {
      base64 += '=';
    }
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const jsonStr = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(jsonStr);

    if (!parsed || typeof parsed !== 'object') return null;

    return {
      lotCode: parsed.l || parsed.lotCode || '',
      farmName: parsed.f || parsed.farmName || '',
      address: parsed.a || parsed.address || '',
      fruitKey: parsed.c || parsed.fruitKey || 'nho',
      cropLine1Key: parsed.cr || parsed.cropLine1Key || '',
      packSpec: parsed.p || parsed.packSpec || '',
      sprayDate: parsed.s || parsed.sprayDate || '',
      harvestDate: parsed.h || parsed.harvestDate || '',
      coatDate: parsed.m || parsed.coatDate || '',
      coatType:
        parsed.t === 'p' || parsed.coatType === 'powder' ? 'powder' : 'liquid',
    };
  } catch {
    return null;
  }
}

export function buildLotUrl(lot) {
  const encoded = encodeLotData(lot);
  if (typeof window === 'undefined') {
    return `https://aloe-shield.vn/?lot=${encoded}`;
  }
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}?lot=${encoded}`;
}
