import {
  PRICING,
  CROPS_LINE1,
  CONDITIONS_LINE1,
  FRUITS_LINE2,
} from '../data/config.js';
import { addDaysISO } from './formatters.js';

function cleanFloat(val, digits = 4) {
  return Number(Number(val).toFixed(digits));
}

/**
 * Phân hệ 1: Tính pha & Lịch phun (Dòng 1 – Chăm sóc Thân & Lá)
 */
export function calculateLine1({
  cropKey,
  conditionKey,
  tankLiters,
  packageType, // 'bottle1L' | 'can5L'
  sprayDate,
}) {
  const crop = CROPS_LINE1[cropKey] || CROPS_LINE1.nho;
  const condition = CONDITIONS_LINE1[conditionKey] || CONDITIONS_LINE1.prevent;
  const volumeL = Math.max(0.1, Number(tankLiters) || 0);

  const rawRate = cleanFloat(crop.baseRate * condition.doseMult, 2);
  const actualRate = cleanFloat(
    Math.min(rawRate, crop.maxRate, condition.cap),
    2
  );
  const isCapped = rawRate > actualRate;
  const capReason =
    actualRate === crop.maxRate && rawRate > crop.maxRate
      ? `Khóa trần sinh lý cây (${crop.maxRate} ml/L)`
      : isCapped
        ? `Khóa trần tình trạng cây (${condition.cap} ml/L)`
        : null;

  const productMl = cleanFloat(actualRate * volumeL, 2);
  const waterLiters = cleanFloat(Math.max(0, volumeL - productMl / 1000), 3);

  const unitPricePerMl =
    packageType === 'can5L'
      ? PRICING.line1_can5L_per_ml
      : PRICING.line1_bottle1L_per_ml;

  const tankCost = Math.round(productMl * unitPricePerMl);
  const showSaoCost = volumeL >= 16;
  const saoCost = Math.round(actualRate * 48 * unitPricePerMl);

  const nextIntervalDays = Math.max(
    3,
    Math.round(crop.intervalDays * condition.dayMult)
  );
  const nextSprayDate = addDaysISO(sprayDate, nextIntervalDays);
  const safeHarvestDate = addDaysISO(sprayDate, crop.phiDays);

  const showHouseholdUnits = productMl < 20;
  const teaspoons = cleanFloat(productMl / 5, 1);
  const bottleCaps = cleanFloat(productMl / 10, 1);

  return {
    crop,
    condition,
    volumeL,
    rawRate,
    actualRate,
    isCapped,
    capReason,
    productMl,
    waterLiters,
    unitPricePerMl,
    tankCost,
    showSaoCost,
    saoCost,
    nextIntervalDays,
    nextSprayDate,
    safeHarvestDate,
    showHouseholdUnits,
    teaspoons,
    bottleCaps,
  };
}

/**
 * Phân hệ 2A: Bộ tính toán Màng bảo quản dung dịch pha sẵn (60.000 đ/lít)
 */
export function calculateLine2Liquid({ fruitKey, weightKg }) {
  const fruit = FRUITS_LINE2[fruitKey] || FRUITS_LINE2.nho;
  const weight = Math.max(1, Number(weightKg) || 0);

  const solutionL = Math.ceil(((weight / fruit.kgPerL) * 1.15) * 2) / 2;
  const batchCost = Math.round(solutionL * PRICING.line2_liquid_per_L);
  const costPerKg = Math.round(batchCost / weight);
  const extraDays = fruit.shelfCoated - fruit.shelfControl;

  return {
    fruit,
    weight,
    solutionL,
    batchCost,
    costPerKg,
    extraDays,
  };
}

/**
 * Phân hệ 3: Pha Bột cô đặc vào nước (Dòng 2B – Dry Premix & Bộ Kit)
 */
export function calculateLine2Powder({
  mode = 'powder100', // 'powder100' | 'kitGel'
  inputDirection = 'byWeight', // 'byWeight' | 'byVolume'
  fruitKey = 'nho',
  weightKg = 50,
  targetLiters = 3.5,
  customPowderPerL = null,
  waterSource = 'ro', // 'ro' | 'tap'
}) {
  const fruit = FRUITS_LINE2[fruitKey] || FRUITS_LINE2.nho;
  const powderPerL =
    customPowderPerL !== null && Number(customPowderPerL) > 0
      ? Number(customPowderPerL)
      : fruit.powderPerL;

  let solutionL = 0;
  let effectiveWeightKg = 0;

  if (inputDirection === 'byWeight') {
    effectiveWeightKg = Math.max(1, Number(weightKg) || 0);
    solutionL = Math.ceil(((effectiveWeightKg / fruit.kgPerL) * 1.15) * 2) / 2;
  } else {
    solutionL = Math.max(0.5, Number(targetLiters) || 0);
    effectiveWeightKg = Math.floor((solutionL / 1.15) * fruit.kgPerL);
  }

  const powderGrams = cleanFloat(solutionL * powderPerL, 2);
  const packs20g = cleanFloat(powderGrams / 20, 2);
  const scoops10g = cleanFloat(powderGrams / 10, 2);

  // Cân bằng nhiệt 57°C: 25% nước ấm = 40% sôi + 60% mát
  const warmWaterMl = Math.round(250 * solutionL);
  const boilingWaterMl = Math.round(0.4 * warmWaterMl);
  const coolMixWarmMl = Math.round(0.6 * warmWaterMl);

  const isKit = mode === 'kitGel';
  const coldTopUpMl = Math.round((isKit ? 500 : 750) * solutionL);
  const aloeGelMl = isKit ? Math.round(250 * solutionL) : 0;
  const gelBottles250ml = isKit ? cleanFloat(aloeGelMl / 250, 2) : 0;

  const batchCost = Math.round(powderGrams * PRICING.line2_powder_per_g);
  const costPerKg =
    effectiveWeightKg > 0 ? Math.round(batchCost / effectiveWeightKg) : 0;

  let rateWarning = null;
  if (powderPerL < 15) {
    rateWarning = {
      level: 'low',
      message:
        'Định mức dưới 15 g/L: Màng bảo quản quá mỏng, giảm hiệu quả khóa ẩm và kéo dài độ tươi.',
    };
  } else if (powderPerL > 35) {
    rateWarning = {
      level: 'high',
      message:
        'Định mức trên 35 g/L: Dung dịch quá đặc, dễ đông thạch khi nguội và gây hô hấp yếm khí làm hư quả.',
    };
  }

  const needsPhAdjustment = waterSource === 'tap';

  return {
    fruit,
    mode,
    isKit,
    inputDirection,
    powderPerL,
    solutionL,
    effectiveWeightKg,
    powderGrams,
    packs20g,
    scoops10g,
    warmWaterMl,
    boilingWaterMl,
    coolMixWarmMl,
    coldTopUpMl,
    aloeGelMl,
    gelBottles250ml,
    batchCost,
    costPerKg,
    rateWarning,
    needsPhAdjustment,
    acidGrams: cleanFloat(solutionL, 2),
    lacticAcidMl: cleanFloat(solutionL, 2),
  };
}
