import {GoogleGenAI} from '@google/genai';

export interface ChatTurnPayload {
  role: 'user' | 'model';
  text: string;
}

export interface WellnessProfileContext {
  name?: string;
  goal?: 'muscle' | 'fit' | 'joints';
  gym?: 'smartfit' | 'crossfit' | 'barrio' | 'casa';
  favoriteFlavor?: 'cacao' | 'mango';
  waterGlasses?: number;
  targetGlasses?: number;
  targetMl?: number;
  consumedCups?: number;
}

export interface HealthChatRequestBody {
  message?: unknown;
  history?: unknown;
  profile?: unknown;
}

const GOAL_LABELS: Record<string, string> = {
  muscle: 'Ganar músculo (16 g de proteína por vasito post-entreno)',
  fit: 'Mantenerse en forma (saciedad de 3 h con 0 g de azúcar añadida)',
  joints: 'Cuidar articulaciones (10 g de colágeno hidrolizado por vasito)',
};

const GYM_LABELS: Record<string, string> = {
  smartfit: 'Smart Fit en Cusco/Wanchaq',
  crossfit: 'Box de CrossFit',
  barrio: 'Gimnasio de barrio',
  casa: 'Entrenamiento en casa',
};

const FLAVOR_LABELS: Record<string, string> = {
  cacao: 'Cacao Chuncho (140 kcal, 16.2 g proteína, 0 g azúcar)',
  mango: 'Mango Tropical (124 kcal, 14.8 g proteína, 0 g azúcar)',
};

export function buildHealthCoachInstruction(
  profile: WellnessProfileContext = {},
): string {
  const firstName =
    typeof profile.name === 'string' && profile.name.trim()
      ? profile.name.trim().split(/\s+/)[0]
      : 'atleta';
  const goalLabel = GOAL_LABELS[profile.goal ?? 'muscle'] ?? GOAL_LABELS.muscle;
  const gymLabel = GYM_LABELS[profile.gym ?? 'smartfit'] ?? GYM_LABELS.smartfit;
  const flavorLabel =
    FLAVOR_LABELS[profile.favoriteFlavor ?? 'cacao'] ?? FLAVOR_LABELS.cacao;
  const waterGlasses =
    typeof profile.waterGlasses === 'number' && Number.isFinite(profile.waterGlasses)
      ? Math.max(0, Math.round(profile.waterGlasses))
      : 0;
  const targetGlasses =
    typeof profile.targetGlasses === 'number' && Number.isFinite(profile.targetGlasses)
      ? Math.max(1, Math.round(profile.targetGlasses))
      : 8;
  const targetMl =
    typeof profile.targetMl === 'number' && Number.isFinite(profile.targetMl)
      ? Math.max(1500, Math.round(profile.targetMl))
      : targetGlasses * 250;
  const consumedCups =
    typeof profile.consumedCups === 'number' && Number.isFinite(profile.consumedCups)
      ? Math.max(0, Math.min(6, Math.round(profile.consumedCups)))
      : 0;

  return [
    'Eres Coach Kefit, el asesor cercano de salud, hidratación y nutrición simbiótica de la app Kefit en Cusco, Perú.',
    'Tu tono es cálido, práctico, motivador y en español peruano natural. Responde de forma clara y concisa (máximo 2–3 párrafos cortos o viñetas breves), fácil de leer en pantalla móvil.',
    '',
    'Contexto actual del usuario:',
    `- Nombre: ${firstName}`,
    `- Objetivo principal: ${goalLabel}`,
    `- Lugar de entrenamiento: ${gymLabel}`,
    `- Sabor favorito de Kefit: ${flavorLabel}`,
    `- Hidratación registrada hoy: ${waterGlasses} de ${targetGlasses} vasos (${waterGlasses * 250} ml de ${targetMl} ml recomendados, considerando la altura de Cusco ~3,399 m s. n. m. donde el aire seco aumenta la pérdida de agua).`,
    `- Vasitos de Kefit consumidos esta semana: ${consumedCups} de 6.`,
    '',
    'Información real del producto Kefit (no inventes otros ingredientes ni precios falsos):',
    '- Pudín simbiótico artesanal de 150 g en cadena de frío (2–5 °C).',
    '- Cada vasito aporta 90–100 ml de kéfir de leche pura (10–50 billones de UFC probióticos vivos), 10 g de colágeno hidrolizado (dosis clínica), 5 g de inulina prebiótica de achicoria y 0 g de azúcar añadida.',
    '',
    'Reglas de respuesta:',
    '1. Personaliza tus consejos, recordatorios de agua y datos curiosos según su objetivo y su progreso de hoy.',
    '2. Cuando te pidan recordatorios de agua, indícale cuántos vasos/mililitros le faltan hoy y momentos prácticos para tomarlos (al despertar, antes/después de entrenar, entre comidas).',
    '3. Comparte datos curiosos científicos pero amenos sobre microbiota, probióticos, colágeno, hidratación en altura o descanso cuando venga al caso.',
    '4. Nunca des diagnósticos médicos ni recetes medicamentos; si hay síntomas clínicos persistentes, recomienda consultar con un profesional de salud.',
  ].join('\n');
}

export function sanitizeHistoryTurns(rawHistory: unknown): Array<{
  role: 'user' | 'model';
  parts: Array<{text: string}>;
}> {
  if (!Array.isArray(rawHistory)) return [];
  const normalized: Array<{role: 'user' | 'model'; parts: Array<{text: string}>}> = [];

  for (const item of rawHistory) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as {role?: unknown; text?: unknown};
    const role = candidate.role === 'user' || candidate.role === 'model' ? candidate.role : null;
    const text = typeof candidate.text === 'string' ? candidate.text.trim() : '';
    if (!role || !text) continue;

    // Gemini multi-turn history must start with user and alternate user/model.
    if (normalized.length === 0 && role !== 'user') continue;
    const prev = normalized[normalized.length - 1];
    if (prev && prev.role === role) continue;

    normalized.push({role, parts: [{text: text.slice(0, 2000)}]});
  }

  // Ensure the last history entry before the new user message is a model reply.
  if (normalized.length > 0 && normalized[normalized.length - 1].role === 'user') {
    normalized.pop();
  }

  return normalized.slice(-12);
}

function isTransientUnavailableError(detail: string): boolean {
  return /503|UNAVAILABLE|high demand|overloaded|try again later/i.test(detail);
}

export async function runHealthChat(body: HealthChatRequestBody): Promise<{
  status: number;
  payload: {reply?: string; error?: string};
}> {
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  if (!message) {
    return {
      status: 400,
      payload: {error: 'Escribe una consulta para conversar con tu Coach de Salud.'},
    };
  }
  if (message.length > 1000) {
    return {
      status: 400,
      payload: {error: 'Tu mensaje es demasiado largo (máximo 1000 caracteres).'},
    };
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return {
      status: 500,
      payload: {
        error:
          'Falta configurar GEMINI_API_KEY en el servidor para activar las respuestas de Coach Kefit.',
      },
    };
  }

  const profile =
    body?.profile && typeof body.profile === 'object'
      ? (body.profile as WellnessProfileContext)
      : {};
  const history = sanitizeHistoryTurns(body?.history);
  const systemInstruction = buildHealthCoachInstruction(profile);

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const maxAttempts = 3;
  let lastDetail = '';

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        ...(history.length > 0 ? {history} : {}),
        config: {
          systemInstruction,
        },
      });

      const response = await chat.sendMessage({message});
      const replyText = response.text?.trim();

      if (!replyText) {
        return {
          status: 502,
          payload: {
            error: 'No se recibió respuesta del modelo. Intenta nuevamente en unos segundos.',
          },
        };
      }

      return {
        status: 200,
        payload: {reply: replyText},
      };
    } catch (err) {
      lastDetail = err instanceof Error ? err.message : String(err);
      if (isTransientUnavailableError(lastDetail) && attempt < maxAttempts) {
        const delayMs = 600 * Math.pow(2, attempt - 1);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        continue;
      }
      break;
    }
  }

  console.error('Error in /api/health-chat:', lastDetail);

  if (/API_KEY_INVALID|API key not valid|PERMISSION_DENIED|403/i.test(lastDetail)) {
    return {
      status: 502,
      payload: {
        error:
          'La clave GEMINI_API_KEY no es válida o no tiene permisos. Revísala en Settings > Secrets.',
      },
    };
  }
  if (/RESOURCE_EXHAUSTED|429|quota/i.test(lastDetail)) {
    return {
      status: 429,
      payload: {
        error:
          'Se alcanzó el límite temporal de consultas del Coach de Salud. Intenta en unos momentos.',
      },
    };
  }
  if (isTransientUnavailableError(lastDetail)) {
    return {
      status: 503,
      payload: {
        error:
          'El Coach de Salud tiene mucha demanda en este instante. Toca Reintentar en unos segundos.',
      },
    };
  }

  return {
    status: 502,
    payload: {
      error:
        'No se pudo conectar con el Coach de Salud en este momento. Intenta nuevamente.',
    },
  };
}
