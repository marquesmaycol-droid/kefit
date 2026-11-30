import {
  ChatMessage,
  FlavorId,
  GoalId,
  HydrationIntervalMinutes,
  PackMix,
  PaymentMethodId,
} from '../types/kefit';

export const UNIT_PRICE_SOL = 9;
export const PACK_TARGET_CUPS = 6;
export const PACK_PRICE_SOL = 50;
export const GLASS_VOLUME_ML = 250;
export const MAX_WATER_GLASSES = 16;
export const HYDRATION_INTERVAL_OPTIONS: HydrationIntervalMinutes[] = [60, 90, 120];

export interface PackPricing {
  totalCups: number;
  unitTotal: number;
  finalTotal: number;
  savings: number;
  isCompletePack: boolean;
}

export interface DailyWaterTarget {
  glasses: number;
  ml: number;
  litersLabel: string;
  reason: string;
}

export interface HydrationStatus {
  glasses: number;
  targetGlasses: number;
  ml: number;
  targetMl: number;
  percent: number;
  remainingGlasses: number;
  goalMet: boolean;
  reminderMessage: string;
}

/**
 * Computes total cups, unit price sum, discounted pack price (S/ 50 for 6 cups),
 * and total savings in Peruvian Soles.
 */
export function calculatePackPricing(mix: PackMix): PackPricing {
  const cacao = Math.max(0, Math.floor(mix.cacao));
  const mango = Math.max(0, Math.floor(mix.mango));
  const totalCups = cacao + mango;
  const unitTotal = totalCups * UNIT_PRICE_SOL;
  const fullPacks = Math.floor(totalCups / PACK_TARGET_CUPS);
  const remainder = totalCups % PACK_TARGET_CUPS;
  const finalTotal = fullPacks * PACK_PRICE_SOL + remainder * UNIT_PRICE_SOL;
  const savings = unitTotal - finalTotal;

  return {
    totalCups,
    unitTotal,
    finalTotal,
    savings,
    isCompletePack: totalCups === PACK_TARGET_CUPS,
  };
}

/**
 * Adjusts a flavor quantity inside the pack while preventing negative counts
 * and capping total pack size to 12 vasitos.
 */
export function updatePackFlavorCount(
  mix: PackMix,
  flavor: FlavorId,
  delta: number,
  maxTotal = 12,
): PackMix {
  const current = mix[flavor];
  const otherFlavor: FlavorId = flavor === 'cacao' ? 'mango' : 'cacao';
  const nextValue = current + delta;

  if (nextValue < 0) {
    return mix;
  }
  if (nextValue + mix[otherFlavor] > maxTotal) {
    return mix;
  }
  return {
    ...mix,
    [flavor]: nextValue,
  };
}

/**
 * Returns the recommended initial 6-cup pack based on favorite flavor.
 */
export function getRecommendedMix(favoriteFlavor: FlavorId): PackMix {
  return favoriteFlavor === 'cacao' ? {cacao: 4, mango: 2} : {cacao: 2, mango: 4};
}

/**
 * Computes daily recommended water intake adjusted by user's fitness goal and Cusco altitude.
 */
export function getDailyWaterTarget(goal: GoalId): DailyWaterTarget {
  switch (goal) {
    case 'muscle':
      return {
        glasses: 10,
        ml: 2500,
        litersLabel: '2.5 L',
        reason: 'Incluye reposición para síntesis proteica y entrenamiento en altura.',
      };
    case 'joints':
      return {
        glasses: 9,
        ml: 2250,
        litersLabel: '2.25 L',
        reason: 'Mantiene lubricado el cartílago y potencia tus 10 g de colágeno.',
      };
    case 'fit':
    default:
      return {
        glasses: 8,
        ml: 2000,
        litersLabel: '2.0 L',
        reason: 'Favorece la saciedad, la digestión con inulina y el clima seco de Cusco.',
      };
  }
}

export function updateWaterGlasses(current: number, delta: number): number {
  const safeCurrent = Number.isFinite(current) ? Math.floor(current) : 0;
  return Math.max(0, Math.min(MAX_WATER_GLASSES, safeCurrent + delta));
}

export function getHydrationStatus(glasses: number, goal: GoalId): HydrationStatus {
  const target = getDailyWaterTarget(goal);
  const clampedGlasses = Math.max(0, Math.min(MAX_WATER_GLASSES, Math.floor(glasses)));
  const ml = clampedGlasses * GLASS_VOLUME_ML;
  const remainingGlasses = Math.max(0, target.glasses - clampedGlasses);
  const percent = Math.min(100, Math.round((clampedGlasses / target.glasses) * 100));
  const goalMet = clampedGlasses >= target.glasses;

  const reminderMessage = goalMet
    ? 'Meta diaria cumplida. Tu cuerpo y tu microbiota están bien hidratados.'
    : remainingGlasses === 1
      ? 'Te falta solo 1 vaso (250 ml) para completar tu meta de hoy.'
      : `Te faltan ${remainingGlasses} vasos (${remainingGlasses * GLASS_VOLUME_ML} ml) hoy · toma 1 vaso antes de tu próximo snack.`;

  return {
    glasses: clampedGlasses,
    targetGlasses: target.glasses,
    ml,
    targetMl: target.ml,
    percent,
    remainingGlasses,
    goalMet,
    reminderMessage,
  };
}

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function syncDailyWaterState(
  waterGlasses: number,
  waterDate: string,
  todayKey: string,
): {waterGlasses: number; waterDate: string} {
  if (!waterDate) {
    return {
      waterGlasses: Math.max(0, Math.min(MAX_WATER_GLASSES, Math.floor(waterGlasses))),
      waterDate: todayKey,
    };
  }
  if (waterDate !== todayKey) {
    return {
      waterGlasses: 0,
      waterDate: todayKey,
    };
  }
  return {
    waterGlasses: Math.max(0, Math.min(MAX_WATER_GLASSES, Math.floor(waterGlasses))),
    waterDate,
  };
}

export interface WaterNotificationContent {
  title: string;
  body: string;
  tag: string;
}

/**
 * Generates localized Web Notification title & body tailored to the user's saved health goal
 * and remaining daily water glasses.
 */
export function buildWaterNotificationContent(params: {
  name: string;
  goal: GoalId;
  waterGlasses: number;
}): WaterNotificationContent {
  const firstName = getFirstName(params.name);
  const status = getHydrationStatus(params.waterGlasses, params.goal);

  if (status.goalMet) {
    const goalSuffix =
      params.goal === 'muscle'
        ? 'tu recuperación muscular'
        : params.goal === 'joints'
          ? 'tus articulaciones'
          : 'tu energía y bienestar';
    return {
      title: `¡Meta de agua cumplida, ${firstName}!`,
      body: `Completaste ${status.glasses} vasos (${(status.ml / 1000).toFixed(2)} L) hoy para cuidar ${goalSuffix}.`,
      tag: 'kefit-water-reminder',
    };
  }

  const remainingLabel =
    status.remainingGlasses === 1
      ? 'te falta 1 vaso (250 ml)'
      : `te faltan ${status.remainingGlasses} vasos (${status.remainingGlasses * GLASS_VOLUME_ML} ml)`;

  switch (params.goal) {
    case 'muscle':
      return {
        title: `Hora de hidratarte, ${firstName} · Ganar músculo`,
        body: `Llevas ${status.glasses}/${status.targetGlasses} vasos: ${remainingLabel} hoy para apoyar tu fuerza y síntesis proteica en Cusco.`,
        tag: 'kefit-water-reminder',
      };
    case 'joints':
      return {
        title: `Cuida tus articulaciones, ${firstName}`,
        body: `Llevas ${status.glasses}/${status.targetGlasses} vasos: ${remainingLabel} hoy para lubricar tus cartílagos junto a tus 10 g de colágeno.`,
        tag: 'kefit-water-reminder',
      };
    case 'fit':
    default:
      return {
        title: `Pausa de agua, ${firstName} · En forma`,
        body: `Llevas ${status.glasses}/${status.targetGlasses} vasos: ${remainingLabel} hoy para sostener tu saciedad y energía en altura.`,
        tag: 'kefit-water-reminder',
      };
  }
}

/**
 * Pure scheduler predicate checking whether a periodic local water notification is due.
 */
export function shouldSendHydrationNotification(params: {
  enabled: boolean;
  permission: string;
  waterGlasses: number;
  goal: GoalId;
  intervalMinutes: HydrationIntervalMinutes;
  lastNotifiedAt?: number;
  nowMs: number;
}): boolean {
  if (!params.enabled || params.permission !== 'granted') return false;
  const status = getHydrationStatus(params.waterGlasses, params.goal);
  if (status.goalMet) return false;
  if (!params.lastNotifiedAt) return true;
  const intervalMs = params.intervalMinutes * 60 * 1000;
  return params.nowMs - params.lastNotifiedAt >= intervalMs;
}

export function canAccessCheckout(isAuthenticated: boolean): boolean {
  return Boolean(isAuthenticated);
}

export function resolvePostOtpScreen(params: {
  authMode: 'signup' | 'login';
  pendingCheckoutAuth: boolean;
}): '04' | '10' | '14' {
  if (params.authMode === 'login') {
    return params.pendingCheckoutAuth ? '14' : '10';
  }
  return '04';
}

export function resolvePostOnboardingScreen(
  pendingCheckoutAuth: boolean,
): '10' | '14' {
  return pendingCheckoutAuth ? '14' : '10';
}

export function buildGeminiHistoryPayload(
  messages: ChatMessage[],
): Array<{role: 'user' | 'model'; text: string}> {
  const cleaned: Array<{role: 'user' | 'model'; text: string}> = [];
  for (const msg of messages) {
    const text = msg.text.trim();
    if (!text) continue;
    if (cleaned.length === 0 && msg.role !== 'user') continue;
    const prev = cleaned[cleaned.length - 1];
    if (prev && prev.role === msg.role) continue;
    cleaned.push({role: msg.role, text});
  }
  if (cleaned.length > 0 && cleaned[cleaned.length - 1].role === 'user') {
    cleaned.pop();
  }
  return cleaned;
}

/**
 * Strips non-digits and formats a 9-digit Peruvian mobile number as "XXX XXX XXX".
 */
export function formatPeruvianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 9);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}

/**
 * Validates that a Peruvian mobile number has 9 digits starting with 9.
 */
export function validatePeruvianPhone(raw: string): {valid: boolean; error?: string} {
  const digits = raw.replace(/\D/g, '');
  if (digits.length !== 9) {
    return {valid: false, error: 'Ingresa los 9 dígitos de tu celular peruano.'};
  }
  if (!digits.startsWith('9')) {
    return {valid: false, error: 'Los móviles peruanos empiezan con 9.'};
  }
  return {valid: true};
}

/**
 * Validates a 6-digit OTP array.
 */
export function validateOtp(otp: string[]): boolean {
  return otp.length === 6 && otp.every((digit) => /^\d$/.test(digit));
}

/**
 * Extracts first name and avatar initial safely.
 */
export function getFirstName(fullName: string): string {
  const trimmed = fullName.trim();
  if (!trimmed) return 'Kefit';
  return trimmed.split(/\s+/)[0];
}

export function getInitial(fullName: string): string {
  const trimmed = fullName.trim();
  if (!trimmed) return 'K';
  return trimmed.charAt(0).toUpperCase();
}

export function getPaymentDisplayName(method: PaymentMethodId): string {
  switch (method) {
    case 'yape':
      return 'Yape';
    case 'plin':
      return 'Plin';
    case 'tarjeta':
      return 'Tarjeta';
  }
}

export function getPaymentQrCaption(method: PaymentMethodId): string {
  switch (method) {
    case 'yape':
      return 'Al confirmar te llega el QR para yapear tu pack.';
    case 'plin':
      return 'Al confirmar te llega el QR para plinear tu pack al instante.';
    case 'tarjeta':
      return 'Pago seguro cifrado con Visa, Mastercard o Diners.';
  }
}

export function parseKefitState<
  T extends {
    hasOnboarded: boolean;
    isAuthenticated?: boolean;
    screen: string;
    notifications?: object;
  },
>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as Partial<T>;
    if (!parsed || typeof parsed !== 'object') return fallback;
    const merged: T = {
      ...fallback,
      ...parsed,
      ...(fallback.notifications
        ? {
            notifications: {
              ...fallback.notifications,
              ...(parsed.notifications && typeof parsed.notifications === 'object'
                ? parsed.notifications
                : {}),
            },
          }
        : {}),
    };
    if (!merged.isAuthenticated && merged.screen === '14') {
      merged.screen = '13';
    }
    if (!parsed.screen) {
      merged.screen = '10';
    }
    return merged;
  } catch {
    return fallback;
  }
}
