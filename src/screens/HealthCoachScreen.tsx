import React, {useEffect, useRef, useState} from 'react';
import {
  AlertCircle,
  Bell,
  BellOff,
  Droplets,
  Lightbulb,
  Loader2,
  Minus,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import {BackButton} from '../components/ScreenChrome';
import {GOAL_HEALTH_INSIGHTS, GOALS} from '../data/kefitData';
import {
  buildGeminiHistoryPayload,
  getDailyWaterTarget,
  getFirstName,
  getHydrationStatus,
  HYDRATION_INTERVAL_OPTIONS,
} from '../logic/kefitStore';
import {WebNotificationPermissionState} from '../logic/webNotifications';
import {
  ChatMessage,
  FlavorId,
  GoalId,
  GymId,
  HydrationIntervalMinutes,
} from '../types/kefit';

interface Screen20Props {
  name: string;
  goal: GoalId;
  gym: GymId;
  favoriteFlavor: FlavorId;
  waterGlasses: number;
  consumedCups: boolean[];
  chatHistory: ChatMessage[];
  hydrationReminderEnabled: boolean;
  hydrationIntervalMinutes: HydrationIntervalMinutes;
  notificationPermission: WebNotificationPermissionState;
  notificationFeedback: string | null;
  onUpdateWater: (delta: number) => void;
  onToggleHydrationReminder: () => void;
  onChangeHydrationInterval: (minutes: HydrationIntervalMinutes) => void;
  onSendTestWaterNotification: () => void;
  onAppendMessages: (newMessages: ChatMessage[]) => void;
  onClearChat: () => void;
  onBack: () => void;
}

const QUICK_PROMPTS = [
  '¿Cuánta agua necesito hoy?',
  'Consejo para mi meta',
  'Dato curioso de salud',
];

function formatTimeLabel(date: Date = new Date()): string {
  return date.toLocaleTimeString('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function renderCleanMessageText(text: string): React.ReactNode {
  const normalized = text.replace(/^\s*\*\s+/gm, '• ');
  const parts = normalized.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-extrabold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const Screen20SaludCoach: React.FC<Screen20Props> = ({
  name,
  goal,
  gym,
  favoriteFlavor,
  waterGlasses,
  consumedCups,
  chatHistory,
  hydrationReminderEnabled,
  hydrationIntervalMinutes,
  notificationPermission,
  notificationFeedback,
  onUpdateWater,
  onToggleHydrationReminder,
  onChangeHydrationInterval,
  onSendTestWaterNotification,
  onAppendMessages,
  onClearChat,
  onBack,
}) => {
  const [insightIndex, setInsightIndex] = useState(0);
  const [inputText, setInputText] = useState('');
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const threadEndRef = useRef<HTMLDivElement | null>(null);

  const firstName = getFirstName(name);
  const goalMeta = GOALS.find((g) => g.id === goal) ?? GOALS[0];
  const waterTarget = getDailyWaterTarget(goal);
  const hydration = getHydrationStatus(waterGlasses, goal);
  const insights = GOAL_HEALTH_INSIGHTS[goal] ?? GOAL_HEALTH_INSIGHTS.muscle;
  const activeInsight = insights[insightIndex % insights.length];
  const consumedCount = consumedCups.filter(Boolean).length;

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({behavior: 'smooth', block: 'end'});
  }, [chatHistory.length, isSending, pendingPrompt, errorMessage]);

  const sendMessageToCoach = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    setErrorMessage(null);
    setLastFailedPrompt(null);
    setPendingPrompt(trimmed);
    setInputText('');
    setIsSending(true);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: formatTimeLabel(),
    };

    try {
      const response = await fetch('/api/health-chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          message: trimmed,
          history: buildGeminiHistoryPayload(chatHistory),
          profile: {
            name,
            goal,
            gym,
            favoriteFlavor,
            waterGlasses: hydration.glasses,
            targetGlasses: hydration.targetGlasses,
            targetMl: hydration.targetMl,
            consumedCups: consumedCount,
          },
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error ||
            'No se pudo obtener respuesta del Coach de Salud en este momento.',
        );
      }

      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.reply,
        timestamp: formatTimeLabel(),
      };

      onAppendMessages([userMsg, modelMsg]);
      setPendingPrompt(null);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Error de conexión con el Coach de Salud.';
      setErrorMessage(message);
      setLastFailedPrompt(trimmed);
      setPendingPrompt(null);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessageToCoach(inputText);
  };

  return (
    <div className="flex-1 bg-[#FAF8F7] flex flex-col min-h-0 overflow-hidden">
      {/* Top Bar */}
      <header className="bg-white border-b border-[#F1E8E4] px-5 pt-3.5 pb-3 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <BackButton onClick={onBack} label="Volver" />
          <h1 className="text-[18px] font-black text-[#3B1E14] leading-tight truncate">
            Coach de Salud
          </h1>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[10.5px] font-extrabold whitespace-nowrap shrink-0">
          {goalMeta.title}
        </span>
      </header>

      {/* Scrollable top widgets + chat thread */}
      <div className="flex-1 flex flex-col min-h-0 overflow-y-auto kefit-scroll px-4 pt-3.5 pb-3 space-y-3">
        {/* Hydration Tracker Card */}
        <section
          aria-label="Control de hidratación diaria"
          className="rounded-3xl bg-white border border-[#EFE7E4] p-4 shadow-[0_2px_12px_rgba(59,30,20,0.03)] shrink-0"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-2xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
                <Droplets className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[14px] font-black text-[#3B1E14] tabular-nums">
                  {hydration.glasses}/{hydration.targetGlasses} vasos
                </p>
                <p className="text-[11.5px] text-[#7A635B] tabular-nums">
                  {(hydration.ml / 1000).toFixed(1)} de {waterTarget.litersLabel} hoy
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onUpdateWater(-1)}
                disabled={hydration.glasses <= 0}
                aria-label="Restar 1 vaso de agua"
                className="w-9 h-9 rounded-xl bg-[#FAF4F1] hover:bg-[#F3E7E2] disabled:opacity-40 text-[#3B1E14] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={() => onUpdateWater(1)}
                aria-label="Sumar 1 vaso de agua"
                className="h-9 px-3 rounded-xl bg-[#D96863] hover:bg-[#CA5954] text-white text-[12px] font-extrabold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                <span>1 vaso</span>
              </button>
            </div>
          </div>

          <div className="w-full h-1.5 rounded-full bg-[#F5ECE8] overflow-hidden mt-3">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${hydration.percent}%`,
                background: 'linear-gradient(90deg, #D96863 0%, #F59B23 100%)',
              }}
            />
          </div>

          {/* Local Web Notification Reminder Strip */}
          <div className="mt-3 pt-3 border-t border-[#F5EEEC] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-xl bg-[#FEF4E1] text-[#A86408] flex items-center justify-center shrink-0">
                  {notificationPermission === 'denied' ? (
                    <BellOff className="w-3.5 h-3.5" />
                  ) : (
                    <Bell className="w-3.5 h-3.5" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-extrabold text-[#3B1E14] leading-tight">
                    Recordatorios locales de agua
                  </p>
                  <p className="text-[10.5px] text-[#8E7971] truncate">
                    {notificationPermission === 'unsupported'
                      ? 'Este navegador no soporta notificaciones locales'
                      : notificationPermission === 'denied'
                        ? 'Permiso bloqueado en tu navegador'
                        : hydrationReminderEnabled
                          ? `Cada ${hydrationIntervalMinutes} min · según ${goalMeta.title}`
                          : `Sugerencias según tu meta ${goalMeta.title}`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={hydrationReminderEnabled}
                aria-label="Activar recordatorios locales de agua"
                onClick={onToggleHydrationReminder}
                disabled={notificationPermission === 'unsupported'}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer disabled:opacity-40 ${
                  hydrationReminderEnabled ? 'bg-[#D96863]' : 'bg-[#E5DCD8]'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    hydrationReminderEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {hydrationReminderEnabled && (
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5" role="group" aria-label="Frecuencia de recordatorio">
                  {HYDRATION_INTERVAL_OPTIONS.map((mins) => {
                    const selected = hydrationIntervalMinutes === mins;
                    return (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => onChangeHydrationInterval(mins)}
                        aria-pressed={selected}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition-colors cursor-pointer tabular-nums ${
                          selected
                            ? 'bg-[#D96863] text-white'
                            : 'bg-[#FAF4F1] text-[#6E564E] hover:bg-[#F3E7E2]'
                        }`}
                      >
                        {mins} min
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onSendTestWaterNotification}
                  className="px-2.5 py-1 rounded-full bg-[#FDF0EE] hover:bg-[#FBE2DF] text-[#C8554F] text-[11px] font-extrabold cursor-pointer transition-colors"
                >
                  Probar aviso
                </button>
              </div>
            )}

            {notificationFeedback && (
              <p
                role="status"
                className="text-[11px] font-bold text-[#9A600D] bg-[#FEF4E1] rounded-xl px-3 py-1.5"
              >
                {notificationFeedback}
              </p>
            )}
          </div>
        </section>

        {/* Goal Insight & Fun Fact Card */}
        <section
          aria-label="Consejo y dato curioso"
          className="rounded-3xl bg-white border border-[#EFE7E4] p-4 shadow-[0_2px_12px_rgba(59,30,20,0.03)] shrink-0"
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold ${
                activeInsight.kind === 'dato'
                  ? 'bg-[#FEF4E1] text-[#A86408]'
                  : 'bg-[#FDF0EE] text-[#C8554F]'
              }`}
            >
              {activeInsight.kind === 'dato' ? (
                <Sparkles className="w-3 h-3" />
              ) : (
                <Lightbulb className="w-3 h-3" />
              )}
              {activeInsight.badge}
            </span>

            <button
              type="button"
              onClick={() => setInsightIndex((idx) => (idx + 1) % insights.length)}
              className="inline-flex items-center gap-1 text-[11.5px] font-extrabold text-[#C8554F] hover:text-[#B1443F] cursor-pointer py-1 px-1.5 rounded-lg"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Otro consejo</span>
            </button>
          </div>

          <p className="text-[14px] font-black text-[#3B1E14]">
            {activeInsight.title}
          </p>
          <p className="text-[12px] leading-[1.45] text-[#6E564E] mt-1">
            {activeInsight.body}
          </p>
        </section>

        {/* Multi-turn Gemini Chat Thread */}
        <section
          aria-label="Conversación con Coach Kefit"
          className="flex-1 min-h-[270px] rounded-3xl bg-white border border-[#EFE7E4] flex flex-col overflow-hidden shadow-[0_2px_12px_rgba(59,30,20,0.03)]"
        >
          <div className="px-4 py-2.5 border-b border-[#F5EEEC] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D96863]" />
              <span className="text-[12.5px] font-extrabold text-[#3B1E14]">
                Chat con Coach Kefit
              </span>
            </div>
            {chatHistory.length > 0 && (
              <button
                type="button"
                onClick={onClearChat}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8E7971] hover:text-[#3B1E14] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Nueva charla</span>
              </button>
            )}
          </div>

          <div
            data-testid="coach-chat-thread"
            className="flex-1 overflow-y-auto kefit-scroll p-3.5 space-y-3"
          >
            {/* Friendly contextual welcome bubble (not part of Gemini history array) */}
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#FAF6F4] border border-[#EFE7E4] px-3.5 py-2.5">
                <p className="text-[12.5px] leading-[1.45] text-[#3B1E14]">
                  ¡Hola, {firstName}! Llevas{' '}
                  <strong className="font-extrabold">
                    {hydration.glasses}/{hydration.targetGlasses} vasos
                  </strong>{' '}
                  para tu meta <strong className="font-extrabold">{goalMeta.title}</strong>. ¿En qué te ayudo?
                </p>
              </div>
            </div>

            {/* Suggested quick prompts when thread has not started */}
            {chatHistory.length === 0 && !pendingPrompt && (
              <div className="pl-9 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessageToCoach(prompt)}
                    className="px-3 py-1.5 rounded-full bg-[#FDF0EE] hover:bg-[#FBE2DF] text-[#C8554F] text-[11.5px] font-extrabold text-left transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Persisted multi-turn messages */}
            {chatHistory.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'items-start gap-2.5'}`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-full bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                      isUser
                        ? 'rounded-tr-sm bg-[#D96863] text-white'
                        : 'rounded-tl-sm bg-[#FAF6F4] border border-[#EFE7E4] text-[#3B1E14]'
                    }`}
                  >
                    <p className="text-[12.5px] leading-[1.48] whitespace-pre-line">
                      {renderCleanMessageText(msg.text)}
                    </p>
                    <p
                      className={`text-[10px] mt-1 tabular-nums ${
                        isUser ? 'text-white/80 text-right' : 'text-[#9A857D]'
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Optimistic pending user bubble while waiting for server */}
            {pendingPrompt && (
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#D96863]/85 text-white px-3.5 py-2.5">
                  <p className="text-[12.5px] leading-[1.48] whitespace-pre-line">
                    {pendingPrompt}
                  </p>
                </div>
              </div>
            )}

            {/* Loading indicator */}
            {isSending && (
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0 mt-0.5">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-[#FAF6F4] border border-[#EFE7E4] px-3.5 py-2.5">
                  <p className="text-[12px] font-bold text-[#7A635B]">
                    Coach Kefit está preparando tu respuesta...
                  </p>
                </div>
              </div>
            )}

            {/* Error Alert (real failure propagation, no silent fallback) */}
            {errorMessage && (
              <div
                role="alert"
                className="rounded-2xl bg-[#FFF3F2] border border-[#F3C5C1] p-3 flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-[#C8554F] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-bold text-[#8E2D28] leading-[1.4]">
                    {errorMessage}
                  </p>
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendMessageToCoach(lastFailedPrompt)}
                      className="mt-1.5 text-[11.5px] font-extrabold text-[#C8554F] underline cursor-pointer"
                    >
                      Reintentar mensaje
                    </button>
                  )}
                </div>
              </div>
            )}

            <div ref={threadEndRef} />
          </div>
        </section>
      </div>

      {/* Bottom Sticky Chat Input */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border-t border-[#F1E8E4] px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Pregúntale a tu Coach de Salud..."
          aria-label="Escribe tu consulta de salud"
          disabled={isSending}
          className="flex-1 h-[44px] px-4 rounded-2xl border border-[#EBE2DE] focus:border-[#D96863] bg-[#FAF8F7] text-[13.5px] font-semibold text-[#3B1E14] placeholder:text-[#9A857D] outline-none"
        />
        <button
          type="submit"
          disabled={isSending || !inputText.trim()}
          aria-label="Enviar mensaje"
          className="w-[44px] h-[44px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] disabled:bg-[#E7B5B2] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          {isSending ? (
            <Loader2 className="w-4.5 h-4.5 animate-spin" />
          ) : (
            <Send className="w-4.5 h-4.5" />
          )}
        </button>
      </form>
    </div>
  );
};
