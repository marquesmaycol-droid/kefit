export type ScreenId =
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | '10'
  | '11'
  | '12'
  | '13'
  | '14'
  | '15'
  | '16'
  | '17'
  | '18'
  | '19'
  | '20';

export type FlavorId = 'cacao' | 'mango';
export type GoalId = 'muscle' | 'fit' | 'joints';
export type GymId = 'smartfit' | 'crossfit' | 'barrio' | 'casa';
export type DistrictId = 'Cusco Centro' | 'Wanchaq' | 'San Sebastián' | 'Santiago';
export type AvatarColorId = 'coral' | 'blush' | 'mango' | 'cream' | 'cacao' | 'stone';
export type PaymentMethodId = 'yape' | 'plin' | 'tarjeta';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface AddressItem {
  id: string;
  label: string;
  street: string;
  district: DistrictId;
  reference: string;
  isDefault: boolean;
}

export type HydrationIntervalMinutes = 60 | 90 | 120;

export interface NotificationSettings {
  mondayReminder: boolean;
  freshnessAlert: boolean;
  whatsappPromos: boolean;
  hydrationReminder: boolean;
  hydrationIntervalMinutes: HydrationIntervalMinutes;
  lastHydrationNotifiedAt?: number;
}

export interface PackMix {
  cacao: number;
  mango: number;
}

export interface KefitAppState {
  hasOnboarded: boolean;
  isAuthenticated: boolean;
  pendingCheckoutAuth: boolean;
  screen: ScreenId;
  previousScreen: ScreenId;
  authMode: 'signup' | 'login';
  phone: string;
  acceptedTerms: boolean;
  otp: string[];
  name: string;
  avatarColor: AvatarColorId;
  goal: GoalId;
  gym: GymId;
  favoriteFlavor: FlavorId;
  selectedProductId: FlavorId;
  packMix: PackMix;
  consumedCups: boolean[];
  paymentMethod: PaymentMethodId;
  addresses: AddressItem[];
  notifications: NotificationSettings;
  showWelcomeToast: boolean;
  packsReceived: number;
  lastOrderConfirmed: boolean;
  waterGlasses: number;
  waterDate: string;
  chatHistory: ChatMessage[];
}

export interface ScreenMeta {
  id: ScreenId;
  title: string;
  section: 'onboarding' | 'main' | 'profile';
}
