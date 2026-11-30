import {
  AvatarColorId,
  DistrictId,
  FlavorId,
  GoalId,
  GymId,
  KefitAppState,
  PackMix,
  PaymentMethodId,
  ScreenMeta,
} from '../types/kefit';

export const SCREEN_META: ScreenMeta[] = [
  {id: '01', title: 'Bienvenida', section: 'onboarding'},
  {id: '02', title: 'Crear cuenta', section: 'onboarding'},
  {id: '03', title: 'Código OTP', section: 'onboarding'},
  {id: '04', title: 'Crea tu usuario', section: 'onboarding'},
  {id: '05', title: 'Tu objetivo', section: 'onboarding'},
  {id: '06', title: 'Tu gimnasio', section: 'onboarding'},
  {id: '07', title: 'Tu sabor inicial', section: 'onboarding'},
  {id: '08', title: 'Dirección de entrega', section: 'onboarding'},
  {id: '09', title: 'Todo listo', section: 'onboarding'},
  {id: '10', title: 'Inicio', section: 'main'},
  {id: '11', title: 'Sabores', section: 'main'},
  {id: '12', title: 'Ficha de producto', section: 'main'},
  {id: '13', title: 'Pack semanal', section: 'main'},
  {id: '14', title: 'Checkout · Pago', section: 'main'},
  {id: '15', title: 'Pedido', section: 'main'},
  {id: '16', title: 'Perfil', section: 'profile'},
  {id: '17', title: 'Editar perfil', section: 'profile'},
  {id: '18', title: 'Direcciones', section: 'profile'},
  {id: '19', title: 'Ajustes y pago', section: 'profile'},
  {id: '20', title: 'Coach de Salud', section: 'main'},
];

export interface AvatarPalette {
  id: AvatarColorId;
  bg: string;
  text: string;
  ring: string;
}

export const AVATAR_COLORS: AvatarPalette[] = [
  {id: 'coral', bg: '#D96863', text: '#FFFFFF', ring: '#D96863'},
  {id: 'blush', bg: '#FCECE9', text: '#C8554F', ring: '#D96863'},
  {id: 'mango', bg: '#F59B23', text: '#FFFFFF', ring: '#F59B23'},
  {id: 'cream', bg: '#FEF1D8', text: '#9B600D', ring: '#F59B23'},
  {id: 'cacao', bg: '#4D2B1D', text: '#FFFFFF', ring: '#4D2B1D'},
  {id: 'stone', bg: '#F3EAE5', text: '#6D4F43', ring: '#6D4F43'},
];

export const GOALS: Array<{id: GoalId; title: string; subtitle: string}> = [
  {
    id: 'muscle',
    title: 'Ganar músculo',
    subtitle: '16 g de proteína para tu post-entreno.',
  },
  {
    id: 'fit',
    title: 'Mantenerme en forma',
    subtitle: 'Saciedad 3 h con 0 g de azúcar añadida.',
  },
  {
    id: 'joints',
    title: 'Cuidar articulaciones',
    subtitle: '10 g de colágeno por vasito, dosis clínica.',
  },
];

export const GYMS: Array<{id: GymId; title: string; subtitle: string}> = [
  {
    id: 'smartfit',
    title: 'Smart Fit',
    subtitle: 'Cadena · sucursales en Cusco y Wanchaq.',
  },
  {
    id: 'crossfit',
    title: 'Box de CrossFit',
    subtitle: 'Entrenamiento funcional en grupo.',
  },
  {
    id: 'barrio',
    title: 'Gimnasio de barrio',
    subtitle: 'El gym de siempre, cerca de casa.',
  },
  {
    id: 'casa',
    title: 'Entreno en casa',
    subtitle: 'Rutinas libres, sin gimnasio.',
  },
];

export const DISTRICTS: DistrictId[] = [
  'Cusco Centro',
  'Wanchaq',
  'San Sebastián',
  'Santiago',
];

export interface FlavorProduct {
  id: FlavorId;
  name: string;
  shortName: string;
  price: number;
  weight: string;
  description: string;
  badges: string[];
  homeBadge: string;
  cardBg: string;
  textColor: string;
  subTextColor: string;
  macrosTop: Array<{value: string; unit: string; label: string}>;
  macrosBottom: Array<{value: string; label: string}>;
  activeDoses: Array<{
    letter: string;
    letterBg: string;
    letterText: string;
    title: string;
    amount: string;
    amountColor: string;
    description: string;
  }>;
}

export const FLAVORS: Record<FlavorId, FlavorProduct> = {
  cacao: {
    id: 'cacao',
    name: 'Cacao Chuncho',
    shortName: 'Cacao',
    price: 9,
    weight: '150 g · cadena de frío 2–5 °C',
    description: 'Cacao orgánico del valle de La Convención, Cusco',
    badges: ['16 g proteína', '0 g azúcar'],
    homeBadge: '16 g proteína',
    cardBg: '#4D2B1D',
    textColor: '#FFFFFF',
    subTextColor: '#E8D8D1',
    macrosTop: [
      {value: '140', unit: 'kcal', label: 'Calorías'},
      {value: '16.2', unit: 'g', label: 'Proteína'},
      {value: '6.5', unit: 'g', label: 'Carbos netos'},
      {value: '0', unit: 'g', label: 'Azúcar añadida'},
    ],
    macrosBottom: [
      {value: '8.0 g', label: 'Fibra dietética'},
      {value: '4.9 g', label: 'Grasas totales'},
      {value: '150 g', label: 'Peso por vasito'},
    ],
    activeDoses: [
      {
        letter: 'K',
        letterBg: '#FDF0EE',
        letterText: '#C95A55',
        title: 'Kéfir de leche pura',
        amount: '90–100 ml',
        amountColor: '#C95A55',
        description: '10–50 billones de UFC vivos: desinflama el intestino y mejora la microbiota.',
      },
      {
        letter: 'C',
        letterBg: '#FDF0EE',
        letterText: '#C95A55',
        title: 'Colágeno hidrolizado',
        amount: '10 g',
        amountColor: '#C95A55',
        description: 'Dosis clínica efectiva para tendones, cartílagos y articulaciones.',
      },
      {
        letter: 'I',
        letterBg: '#FEF4E1',
        letterText: '#C57D12',
        title: 'Inulina de achicoria',
        amount: '5 g',
        amountColor: '#C57D12',
        description: 'Fibra prebiótica que alimenta las bacterias benéficas.',
      },
      {
        letter: 'P',
        letterBg: '#F4EAE5',
        letterText: '#4D2B1D',
        title: 'Cacao Chuncho orgánico',
        amount: '8 g',
        amountColor: '#4D2B1D',
        description: 'Polifenoles antioxidantes y magnesio natural de La Convención.',
      },
    ],
  },
  mango: {
    id: 'mango',
    name: 'Mango Tropical',
    shortName: 'Mango',
    price: 9,
    weight: '150 g · cadena de frío 2–5 °C',
    description: 'Pulpa licuada de mango fresco, dulzura real sin azúcar',
    badges: ['0 g azúcar', '8 g fibra'],
    homeBadge: '0 g azúcar',
    cardBg: '#F59B23',
    textColor: '#3B1E14',
    subTextColor: '#5B3418',
    macrosTop: [
      {value: '124', unit: 'kcal', label: 'Calorías'},
      {value: '14.8', unit: 'g', label: 'Proteína'},
      {value: '7.4', unit: 'g', label: 'Carbos netos'},
      {value: '0', unit: 'g', label: 'Azúcar añadida'},
    ],
    macrosBottom: [
      {value: '8.0 g', label: 'Fibra dietética'},
      {value: '2.4 g', label: 'Grasas totales'},
      {value: '150 g', label: 'Peso por vasito'},
    ],
    activeDoses: [
      {
        letter: 'K',
        letterBg: '#FDF0EE',
        letterText: '#C95A55',
        title: 'Kéfir de leche pura',
        amount: '90–100 ml',
        amountColor: '#C95A55',
        description: '10–50 billones de UFC vivos: desinflama el intestino y mejora la microbiota.',
      },
      {
        letter: 'C',
        letterBg: '#FDF0EE',
        letterText: '#C95A55',
        title: 'Colágeno hidrolizado',
        amount: '10 g',
        amountColor: '#C95A55',
        description: 'Dosis clínica efectiva para tendones, cartílagos y articulaciones.',
      },
      {
        letter: 'I',
        letterBg: '#FEF4E1',
        letterText: '#C57D12',
        title: 'Inulina de achicoria',
        amount: '5 g',
        amountColor: '#C57D12',
        description: 'Fibra prebiótica que alimenta las bacterias benéficas.',
      },
      {
        letter: 'M',
        letterBg: '#FEF4E1',
        letterText: '#B86E07',
        title: 'Pulpa de mango Kent',
        amount: '25 g',
        amountColor: '#B86E07',
        description: 'Vitamina C natural y beta-carotenos sin azúcares añadidos.',
      },
    ],
  },
};

export const PAYMENT_METHODS: Array<{
  id: PaymentMethodId;
  name: string;
  subtitle: string;
  recommended?: boolean;
}> = [
  {
    id: 'yape',
    name: 'Yape',
    subtitle: 'QR o número · cobro instantáneo',
    recommended: true,
  },
  {
    id: 'plin',
    name: 'Plin',
    subtitle: 'Cobro al instante entre bancos',
  },
  {
    id: 'tarjeta',
    name: 'Tarjeta',
    subtitle: 'Visa · Mastercard · diners',
  },
];

export const PRODUCTION_TIMELINE = [
  {
    day: 'SÁB',
    title: 'Inoculación del kéfir',
    description: 'Higienización de equipos y cultivo del lote.',
    tint: '#FDF0EE',
    text: '#C8554F',
  },
  {
    day: 'DOM',
    title: 'Fermentación lenta 24 h y mezcla',
    description: 'Envasado en frío con dosis activas exactas.',
    tint: '#FEF4E1',
    text: '#A86408',
  },
  {
    day: 'LUN',
    title: 'Entrega en cadena de frío',
    description: 'De 8:00 a 11:00 a. m. directo a tu puerta.',
    tint: '#FDF0EE',
    text: '#C8554F',
  },
];

export interface HealthInsightCard {
  id: string;
  kind: 'consejo' | 'dato';
  badge: string;
  title: string;
  body: string;
}

export const GOAL_HEALTH_INSIGHTS: Record<GoalId, HealthInsightCard[]> = {
  muscle: [
    {
      id: 'muscle-tip-1',
      kind: 'consejo',
      badge: 'Para ganar músculo',
      title: 'Ventana proteica post-entreno',
      body: 'Combina 1 vasito de Cacao Chuncho (16.2 g de proteína) con 500 ml de agua dentro de los 60 minutos posteriores a entrenar para optimizar la síntesis muscular.',
    },
    {
      id: 'muscle-fact-1',
      kind: 'dato',
      badge: 'Dato curioso',
      title: 'El músculo es ~75 % agua',
      body: 'Incluso una deshidratación leve del 2 % puede reducir hasta en 10 % tu fuerza explosiva en altura. En Cusco (3,399 m), tu cuerpo pierde más agua al respirar.',
    },
    {
      id: 'muscle-tip-2',
      kind: 'consejo',
      badge: 'Microbiota y proteína',
      title: 'Absorbe mejor tus aminoácidos',
      body: 'Los 10–50 billones de UFC del kéfir vivo ayudan a reducir la inflamación intestinal, favoreciendo una mejor absorción de proteínas y minerales como el magnesio.',
    },
  ],
  fit: [
    {
      id: 'fit-tip-1',
      kind: 'consejo',
      badge: 'Mantenerme en forma',
      title: 'Saciedad real sin picos de glucosa',
      body: 'Los 5 g de inulina de achicoria + 0 g de azúcar añadida mantienen tu energía estable por 3 horas. Toma 1 vaso de agua antes de tu snack para potenciar la saciedad.',
    },
    {
      id: 'fit-fact-1',
      kind: 'dato',
      badge: 'Dato curioso',
      title: '¿Sed o hambre entre comidas?',
      body: 'El hipotálamo procesa las señales de sed ligera y hambre en zonas vecinas. Tomar un vaso de agua (250 ml) y esperar 10 minutos evita picoteos innecesarios.',
    },
    {
      id: 'fit-tip-2',
      kind: 'consejo',
      badge: 'Ritmo circadiano',
      title: 'Primer vaso al despertar',
      body: 'Después de dormir 7–8 horas en clima seco andino pierdes cerca de 400 ml de agua. Empieza el día con 1–2 vasos antes del café.',
    },
  ],
  joints: [
    {
      id: 'joints-tip-1',
      kind: 'consejo',
      badge: 'Cuidar articulaciones',
      title: 'Dosis clínica + hidratación del cartílago',
      body: 'Cada vasito Kefit aporta 10 g de colágeno hidrolizado. El cartílago articular es hasta 80 % agua: hidratarte bien permite que los nutrientes lleguen sin fricción.',
    },
    {
      id: 'joints-fact-1',
      kind: 'dato',
      badge: 'Dato curioso',
      title: 'Vitamina C + colágeno: dúo clave',
      body: 'La vitamina C natural del mango Kent actúa como cofactor indispensable para que tu organismo ensamble nuevas fibras de colágeno en tendones y ligamentos.',
    },
    {
      id: 'joints-tip-2',
      kind: 'consejo',
      badge: 'Recuperación diaria',
      title: 'Constancia de lunes a sábado',
      body: 'Estudios clínicos muestran mejoras articulares sostenidas al consumir 10 g diarios de péptidos de colágeno durante 8–12 semanas continuas.',
    },
  ],
};

export const INITIAL_STATE: KefitAppState = {
  hasOnboarded: true,
  isAuthenticated: false,
  pendingCheckoutAuth: false,
  screen: '10',
  previousScreen: '10',
  authMode: 'signup',
  phone: '984 512 907',
  acceptedTerms: true,
  otp: ['1', '2', '3', '4', '5', '6'],
  name: 'Valeria Quispe',
  avatarColor: 'coral',
  goal: 'muscle',
  gym: 'smartfit',
  favoriteFlavor: 'cacao',
  selectedProductId: 'cacao',
  packMix: {cacao: 4, mango: 2} satisfies PackMix,
  consumedCups: [false, false, false, false, false, false],
  paymentMethod: 'yape',
  addresses: [
    {
      id: 'casa',
      label: 'Casa',
      street: 'Av. La Cultura 1208',
      district: 'Wanchaq',
      reference: 'Portón verde, 2.° piso',
      isDefault: true,
    },
    {
      id: 'gym',
      label: 'Gimnasio',
      street: 'Av. El Sol 1040',
      district: 'Cusco Centro',
      reference: 'Dejar en recepción',
      isDefault: false,
    },
  ],
  notifications: {
    mondayReminder: true,
    freshnessAlert: true,
    whatsappPromos: false,
    hydrationReminder: false,
    hydrationIntervalMinutes: 90,
  },
  showWelcomeToast: false,
  packsReceived: 0,
  lastOrderConfirmed: false,
  waterGlasses: 4,
  waterDate: '',
  chatHistory: [],
};
