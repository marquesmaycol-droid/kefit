import React from 'react';
import {
  Calendar,
  Check,
  ChevronRight,
  Droplets,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Snowflake,
  Sparkles,
  Thermometer,
  Truck,
  X,
} from 'lucide-react';
import {KefitCup, PaymentBadge, UserAvatar} from '../components/KefitCup';
import {BackButton} from '../components/ScreenChrome';
import {
  FLAVORS,
  GOAL_HEALTH_INSIGHTS,
  PAYMENT_METHODS,
} from '../data/kefitData';
import {
  calculatePackPricing,
  getFirstName,
  getHydrationStatus,
  getInitial,
  getPaymentDisplayName,
  getPaymentQrCaption,
} from '../logic/kefitStore';
import {
  AvatarColorId,
  FlavorId,
  GoalId,
  PackMix,
  PaymentMethodId,
  ScreenId,
} from '../types/kefit';

/* Screen 10: Inicio */
interface Screen10Props {
  isAuthenticated: boolean;
  name: string;
  avatarColor: AvatarColorId;
  goal: GoalId;
  waterGlasses: number;
  packMix: PackMix;
  consumedCups: boolean[];
  lastOrderConfirmed: boolean;
  showWelcomeToast: boolean;
  onDismissWelcomeToast: () => void;
  onSelectGoal: (goal: GoalId) => void;
  onToggleCup: (index: number) => void;
  onUpdateWater: (delta: number) => void;
  onSelectProduct: (flavor: FlavorId) => void;
  onStartAuth: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const QUICK_GOAL_PILLS: Array<{id: GoalId; label: string}> = [
  {id: 'muscle', label: 'Ganar músculo'},
  {id: 'fit', label: 'En forma'},
  {id: 'joints', label: 'Articulaciones'},
];

export const Screen10Inicio: React.FC<Screen10Props> = ({
  isAuthenticated,
  name,
  avatarColor,
  goal,
  waterGlasses,
  packMix,
  consumedCups,
  lastOrderConfirmed,
  showWelcomeToast,
  onDismissWelcomeToast,
  onSelectGoal,
  onToggleCup,
  onUpdateWater,
  onSelectProduct,
  onStartAuth,
  onNavigate,
}) => {
  const firstName = getFirstName(name);
  const initial = getInitial(name);
  const consumedCount = consumedCups.filter(Boolean).length;
  const hydration = getHydrationStatus(waterGlasses, goal);
  const pricing = calculatePackPricing(packMix);
  const dailyInsight =
    (GOAL_HEALTH_INSIGHTS[goal] ?? GOAL_HEALTH_INSIGHTS.muscle)[0];

  return (
    <div className="relative flex-1 bg-[#FAF8F7] overflow-y-auto kefit-scroll px-5 pt-4 pb-5 space-y-4">
      {/* Top Bar / Welcome Toast */}
      {isAuthenticated && showWelcomeToast ? (
        <div className="relative z-20 rounded-2xl bg-white border border-[#EFE7E4] px-4 py-3 shadow-[0_10px_28px_rgba(59,30,20,0.1)] flex items-start justify-between gap-2">
          <div>
            <p className="text-[13.5px] font-extrabold text-[#3B1E14]">
              ¡Bienvenido a Kefit, {firstName}!
            </p>
            <p className="text-[12px] text-[#7A635B] mt-0.5">
              Tu pack ya está listo en la pestaña Pack.
            </p>
          </div>
          <button
            type="button"
            onClick={onDismissWelcomeToast}
            aria-label="Cerrar aviso de bienvenida"
            className="p-1 text-[#9A857D] hover:text-[#3B1E14] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="min-w-0">
            {isAuthenticated ? (
              <>
                <p className="text-[12px] font-bold text-[#9A857D]">Cusco</p>
                <h1 className="text-[22px] font-black text-[#3B1E14] leading-tight truncate">
                  Hola, {firstName}
                </h1>
              </>
            ) : (
              <>
                <span className="text-[24px] font-black tracking-tight text-[#D96863] leading-none">
                  kefit<span className="text-[#F59B23]">.</span>
                </span>
                <p className="text-[12px] font-bold text-[#8E7971] mt-0.5">
                  Cusco · explora sin registro
                </p>
              </>
            )}
          </div>

          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => onNavigate('16')}
              aria-label="Ir a mi perfil"
              className="cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-[#D96863] shrink-0"
            >
              <UserAvatar initial={initial} colorId={avatarColor} size="sm" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onStartAuth}
              className="px-3.5 py-2 rounded-full bg-white border border-[#EBE2DE] hover:border-[#D96863] text-[12.5px] font-extrabold text-[#3B1E14] shrink-0 transition-colors cursor-pointer"
            >
              Entrar
            </button>
          )}
        </div>
      )}

      {!isAuthenticated && !lastOrderConfirmed ? (
        /* Clean Hero Card */
        <div className="relative rounded-3xl bg-white border border-[#EFE7E4] p-4.5 overflow-hidden shadow-[0_4px_16px_rgba(59,30,20,0.04)] flex items-center justify-between gap-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#FDF0EE]"
          />
          <div className="relative z-10 flex-1 min-w-0">
            <h1 className="text-[20px] leading-[1.18] font-black text-[#3B1E14]">
              Pack semanal · S/ {pricing.finalTotal}
            </h1>
            <p className="text-[12.5px] text-[#7A635B] mt-1">
              6 vasitos · envío gratis los lunes
            </p>
            <button
              type="button"
              onClick={() => onNavigate('13')}
              className="mt-3.5 h-[42px] px-5 rounded-2xl bg-[#D96863] hover:bg-[#CA5954] text-white text-[13px] font-extrabold shadow-[0_6px_16px_rgba(217,104,99,0.25)] transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>Armar mi pack</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="relative z-10 flex items-center shrink-0">
            <div className="-rotate-6 -mr-2">
              <KefitCup variant="mango" size="sm" />
            </div>
            <div className="rotate-6">
              <KefitCup variant="cacao" size="sm" />
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Coral Delivery Banner */}
          <button
            type="button"
            onClick={() => onNavigate(isAuthenticated ? '14' : '13')}
            className="w-full text-left rounded-3xl bg-[#D96863] hover:bg-[#CE5E59] text-white p-4 flex items-center gap-3.5 shadow-[0_8px_20px_rgba(217,104,99,0.22)] transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl bg-white/18 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13.5px] font-extrabold leading-snug">
                Próxima entrega: lunes 8–11 a.&nbsp;m.
              </p>
              <p className="text-[12px] text-white/90 mt-0.5">
                Lote fresco #K-2411 · cadena de frío
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-white/85 shrink-0" />
          </button>

          {/* Compact Weekly Cup Consumption Tracker */}
          <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 shadow-[0_2px_12px_rgba(59,30,20,0.03)]">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-[14px] font-extrabold text-[#3B1E14] tabular-nums">
                {consumedCount} de 6 vasitos esta semana
              </p>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11px] font-extrabold">
                Activo
              </span>
            </div>

            <div className="flex items-center gap-2">
              {consumedCups.map((done, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onToggleCup(idx)}
                  aria-label={`Vasito ${idx + 1}: ${done ? 'consumido' : 'pendiente'}`}
                  aria-pressed={done}
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    done
                      ? 'bg-[#D96863] text-white shadow-[0_2px_6px_rgba(217,104,99,0.28)]'
                      : 'bg-[#FDF0EE] text-[#D9A19D] hover:bg-[#FBE2DF]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={3} />
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Sabores */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#C8554F]">
            SABORES
          </p>
          <button
            type="button"
            onClick={() => onNavigate('11')}
            className="text-[12px] font-extrabold text-[#C8554F] hover:underline cursor-pointer"
          >
            Ver todos
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {(['cacao', 'mango'] as FlavorId[]).map((flavorId) => {
            const flavor = FLAVORS[flavorId];
            return (
              <button
                key={flavorId}
                type="button"
                onClick={() => onSelectProduct(flavorId)}
                className="relative text-left rounded-3xl p-3.5 h-[142px] overflow-hidden flex flex-col justify-between transition-transform active:scale-[0.98] cursor-pointer"
                style={{backgroundColor: flavor.cardBg}}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-white/15"
                />
                <div>
                  <p
                    className="text-[14.5px] font-black leading-tight"
                    style={{color: flavor.textColor}}
                  >
                    {flavor.name}
                  </p>
                  <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-white text-[#3B1E14] text-[10.5px] font-extrabold">
                    {flavor.homeBadge}
                  </span>
                </div>

                <div className="flex items-end justify-between relative z-10">
                  <span
                    className="text-[14px] font-black tabular-nums"
                    style={{color: flavor.textColor}}
                  >
                    S/ {flavor.price}
                  </span>
                  <div className="-mb-2 -mr-1">
                    <KefitCup variant={flavorId} size="sm" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Hydration & Goal Card */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 shadow-[0_2px_12px_rgba(59,30,20,0.03)] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-2xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
              <Droplets className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <p className="text-[14px] font-extrabold text-[#3B1E14] tabular-nums">
                Agua hoy: {hydration.glasses}/{hydration.targetGlasses} vasos
              </p>
              <p className="text-[11px] text-[#7A635B] tabular-nums">
                {(hydration.ml / 1000).toFixed(1)} de {(hydration.targetMl / 1000).toFixed(1)} L
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onUpdateWater(1)}
            aria-label="Registrar 1 vaso de agua"
            className="h-8 px-3 rounded-full bg-[#FDF0EE] hover:bg-[#FBE2DF] text-[#C8554F] text-[11.5px] font-extrabold inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>1 vaso</span>
          </button>
        </div>

        <div className="w-full h-1.5 rounded-full bg-[#F5ECE8] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${hydration.percent}%`,
              background: 'linear-gradient(90deg, #D96863 0%, #F59B23 100%)',
            }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label="Objetivo de salud rápido">
          {QUICK_GOAL_PILLS.map((pill) => {
            const active = goal === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectGoal(pill.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#D96863] text-white'
                    : 'bg-[#FAF4F1] text-[#6E564E] hover:bg-[#F3E7E2]'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#F4ECE8]">
          <p className="text-[11.5px] text-[#6E564E] truncate">
            <span className="font-extrabold text-[#A86408]">Tip:</span> {dailyInsight.title}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('20')}
            className="px-3 py-1.5 rounded-xl bg-[#3B1E14] hover:bg-[#4D2B1D] text-white text-[11.5px] font-extrabold inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-[#F59B23]" />
            <span>Coach</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* Screen 11: Sabores */
interface Screen11Props {
  packMix: PackMix;
  onUpdateMix: (flavor: FlavorId, delta: number) => void;
  onSelectProduct: (flavor: FlavorId) => void;
  onGoPack: () => void;
}

export const Screen11Sabores: React.FC<Screen11Props> = ({
  packMix,
  onUpdateMix,
  onSelectProduct,
  onGoPack,
}) => {
  const pricing = calculatePackPricing(packMix);

  return (
    <div className="flex-1 bg-[#FAF8F7] overflow-y-auto kefit-scroll flex flex-col justify-between px-5 pt-5 pb-3">
      <div className="space-y-3.5">
        <div>
          <h1 className="text-[28px] font-black text-[#3B1E14] leading-tight">
            Sabores
          </h1>
          <p className="text-[13px] text-[#7A635B] mt-0.5">
            Elige tus 6 vasitos (S/ 50 el pack)
          </p>
        </div>

        {/* Flavor Cards */}
        {(['cacao', 'mango'] as FlavorId[]).map((flavorId) => {
          const flavor = FLAVORS[flavorId];
          const count = packMix[flavorId];
          return (
            <div
              key={flavorId}
              className="relative rounded-[26px] p-4 overflow-hidden"
              style={{backgroundColor: flavor.cardBg}}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-8 w-40 h-40 rounded-full bg-white/12"
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(flavorId)}
                      className="text-[19px] font-black leading-tight text-left hover:underline cursor-pointer"
                      style={{color: flavor.textColor}}
                    >
                      {flavor.name}
                    </button>
                    <span
                      className="px-2.5 py-0.5 rounded-full bg-white/25 text-[11.5px] font-extrabold tabular-nums"
                      style={{color: flavor.textColor}}
                    >
                      S/ {flavor.price}
                    </span>
                  </div>

                  <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-white text-[#3B1E14] text-[10.5px] font-extrabold">
                    {flavor.homeBadge}
                  </span>

                  <p
                    className="text-[12px] leading-[1.4] mt-2"
                    style={{color: flavor.subTextColor}}
                  >
                    {flavor.description}
                  </p>
                </div>

                {/* Right cup + stepper */}
                <div className="flex flex-col items-end justify-between shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(flavorId)}
                    aria-label={`Ver ficha de ${flavor.name}`}
                    className="p-1 cursor-pointer hover:scale-105 transition-transform"
                  >
                    <KefitCup variant={flavorId} size="md" />
                  </button>

                  <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => onUpdateMix(flavorId, -1)}
                      aria-label={`Quitar ${flavor.name}`}
                      className="w-7 h-7 rounded-full bg-white/25 hover:bg-white/35 flex items-center justify-center cursor-pointer transition-colors"
                      style={{color: flavor.textColor}}
                    >
                      <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </button>
                    <span
                      className="min-w-[16px] text-center text-[14px] font-black tabular-nums"
                      style={{color: flavor.textColor}}
                    >
                      {count}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateMix(flavorId, 1)}
                      aria-label={`Agregar ${flavor.name}`}
                      className="w-7 h-7 rounded-full bg-white/25 hover:bg-white/35 flex items-center justify-center cursor-pointer transition-colors"
                      style={{color: flavor.textColor}}
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Floating Pack Summary Bar */}
      <div className="mt-3 rounded-2xl bg-white border border-[#EFE7E4] px-4 py-3 flex items-center justify-between gap-3 shadow-[0_6px_20px_rgba(59,30,20,0.06)]">
        <div className="min-w-0">
          <p className="text-[14px] font-black text-[#3B1E14] tabular-nums">
            {pricing.totalCups}/6 vasitos · S/ {pricing.finalTotal}
          </p>
          <p className="text-[11.5px] font-bold text-[#C8554F] truncate">
            {pricing.isCompletePack
              ? 'Pack completo · ahorras S/ 4'
              : `Faltan ${Math.max(0, 6 - pricing.totalCups)} para pack de S/ 50`}
          </p>
        </div>
        <button
          type="button"
          onClick={onGoPack}
          className="px-4 py-2.5 rounded-full bg-[#D96863] hover:bg-[#CA5954] text-white text-[12.5px] font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          Ir al pack
        </button>
      </div>
    </div>
  );
};

/* Screen 12: Ficha de producto */
interface Screen12Props {
  flavorId: FlavorId;
  packMix: PackMix;
  onAddFlavor: (flavor: FlavorId) => void;
  onBack: () => void;
  onGoPack: () => void;
}

export const Screen12FichaProducto: React.FC<Screen12Props> = ({
  flavorId,
  packMix,
  onAddFlavor,
  onBack,
  onGoPack,
}) => {
  const product = FLAVORS[flavorId];
  const pricing = calculatePackPricing(packMix);
  const isCacao = flavorId === 'cacao';

  return (
    <div className="flex-1 bg-white flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto kefit-scroll">
        {/* Top Colored Hero */}
        <div
          className="relative px-5 pt-4 pb-6 overflow-hidden"
          style={{backgroundColor: product.cardBg}}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 -left-10 w-36 h-36 rounded-full bg-white/8"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 -right-8 w-44 h-44 rounded-full bg-white/10"
          />

          <div className="relative z-10 flex items-center gap-3 mb-4">
            <BackButton onClick={onBack} label="Volver" variant="glass" />
            <span
              className="text-[14.5px] font-extrabold"
              style={{color: isCacao ? '#FFFFFF' : '#3B1E14'}}
            >
              Ficha del sabor
            </span>
          </div>

          <div className="relative z-10 flex items-center justify-between px-2">
            <div className="flex flex-col items-start gap-2 pt-8">
              {product.badges.map((badge) => (
                <span
                  key={badge}
                  className="px-3.5 py-1.5 rounded-full bg-white text-[#3B1E14] text-[12px] font-extrabold shadow-sm"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="mr-2">
              <KefitCup variant={flavorId} size="xl" />
            </div>
          </div>
        </div>

        {/* White Details Sheet */}
        <div className="px-5 pt-5 pb-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-[24px] font-black text-[#3B1E14] leading-tight">
                {product.name}
              </h1>
              <p className="text-[13px] text-[#7A635B] mt-1 leading-[1.4]">
                {product.description}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[22px] font-black text-[#3B1E14] tabular-nums">
                S/ {product.price}
              </p>
              <p className="text-[11px] text-[#8E7971] whitespace-nowrap">
                150 g · por vasito
              </p>
            </div>
          </div>

          {/* Macros Card */}
          <div className="rounded-2xl border border-[#EFE7E4] bg-white p-4">
            <div className="grid grid-cols-4 divide-x divide-[#F2E9E5] text-center pb-3.5 border-b border-[#F2E9E5]">
              {product.macrosTop.map((m) => (
                <div key={m.label} className="px-1">
                  <p className="text-[18px] font-black text-[#3B1E14] tabular-nums leading-none">
                    {m.value}
                    <span className="text-[10.5px] font-bold text-[#8E7971] ml-0.5">
                      {m.unit}
                    </span>
                  </p>
                  <p className="text-[10.5px] text-[#8E7971] mt-1.5 leading-tight">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 text-center">
              {product.macrosBottom.map((m) => (
                <div key={m.label}>
                  <p className="text-[12px] font-extrabold text-[#3B1E14] tabular-nums">
                    {m.value}{' '}
                    <span className="font-normal text-[#7A635B]">{m.label}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Active Doses */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#C8554F]">
                DOSIS ACTIVAS REALES
              </p>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11px] font-extrabold">
                <Check className="w-3 h-3" strokeWidth={3} />
                Sin fairy dusting
              </span>
            </div>

            <div className="rounded-2xl border border-[#EFE7E4] bg-white divide-y divide-[#F5EEEC]">
              {product.activeDoses.map((dose) => (
                <div key={dose.title} className="p-3.5 flex items-start gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-[14px] shrink-0"
                    style={{backgroundColor: dose.letterBg, color: dose.letterText}}
                  >
                    {dose.letter}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[14px] font-extrabold text-[#3B1E14]">
                        {dose.title}
                      </p>
                      <span
                        className="text-[13px] font-extrabold tabular-nums whitespace-nowrap"
                        style={{color: dose.amountColor}}
                      >
                        {dose.amount}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#7A635B] leading-[1.4] mt-0.5">
                      {dose.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sticky CTA */}
      <div className="bg-white border-t border-[#F1E8E4] px-5 pt-3 pb-3 shrink-0">
        {pricing.isCompletePack ? (
          <button
            type="button"
            onClick={onGoPack}
            className="w-full h-[50px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] text-white text-[15px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-colors cursor-pointer"
          >
            Pack completo · Ir a mi pack
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onAddFlavor(flavorId)}
            className="w-full h-[50px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] text-white text-[15px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-colors cursor-pointer"
          >
            Agregar al pack ({pricing.totalCups}/6)
          </button>
        )}
        <p className="text-center text-[11.5px] text-[#9A857D] mt-2 tabular-nums">
          {pricing.isCompletePack
            ? 'Tu mezcla semanal está completa: 6 vasitos'
            : `Llevas ${pricing.totalCups} vasitos · completa 6 para S/ 50`}
        </p>
      </div>
    </div>
  );
};

/* Screen 13: Pack semanal */
interface Screen13Props {
  isAuthenticated: boolean;
  packMix: PackMix;
  onUpdateMix: (flavor: FlavorId, delta: number) => void;
  onGoCheckout: () => void;
}

export const Screen13PackSemanal: React.FC<Screen13Props> = ({
  isAuthenticated,
  packMix,
  onUpdateMix,
  onGoCheckout,
}) => {
  const pricing = calculatePackPricing(packMix);
  const progressPct = Math.min(100, (pricing.totalCups / 6) * 100);

  return (
    <div className="flex-1 bg-[#FAF8F7] overflow-y-auto kefit-scroll px-5 pt-5 pb-5 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-[28px] font-black text-[#3B1E14] leading-tight">
            Pack semanal
          </h1>
          <p className="text-[13px] text-[#7A635B] mt-0.5">
            Cada lunes · envío gratis
          </p>
        </div>
        <span className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11px] font-extrabold shrink-0">
          {isAuthenticated ? 'Activa' : 'Sin registro'}
        </span>
      </div>

      {/* Compact Price Banner */}
      <div className="rounded-3xl bg-[#FDF0EE] border border-[#F3C5C1] p-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[28px] font-black text-[#3B1E14] leading-none tabular-nums">
            S/ {pricing.finalTotal}{' '}
            <span className="text-[13px] font-bold text-[#7A635B]">/ semana</span>
          </p>
          <p className="text-[12px] text-[#6E564E] mt-1 tabular-nums">
            {pricing.totalCups} vasitos · delivery incluido
          </p>
        </div>
        {pricing.savings > 0 && (
          <span className="px-3 py-1 rounded-full bg-[#FEF4E1] text-[#A86408] text-[11.5px] font-extrabold tabular-nums shrink-0">
            Ahorras S/ {pricing.savings}
          </span>
        )}
      </div>

      {/* Tu mezcla */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 space-y-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#C8554F]">
            TU MEZCLA
          </p>
          <p className="text-[12px] font-extrabold text-[#C8554F] tabular-nums">
            {pricing.totalCups} de 6 vasitos
          </p>
        </div>

        {(['cacao', 'mango'] as FlavorId[]).map((flavorId) => {
          const flavor = FLAVORS[flavorId];
          const count = packMix[flavorId];
          return (
            <div
              key={flavorId}
              className="flex items-center justify-between gap-3 pb-3 border-b border-[#F5EEEC] last:border-b-0 last:pb-0"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-[#FAF4F1] flex items-center justify-center shrink-0">
                  <KefitCup variant={flavorId} size="xs" />
                </div>
                <div className="min-w-0">
                  <p className="text-[14.5px] font-extrabold text-[#3B1E14] truncate">
                    {flavor.name}
                  </p>
                  <p className="text-[11.5px] text-[#8E7971]">S/ {flavor.price} c/u</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onUpdateMix(flavorId, -1)}
                  aria-label={`Restar ${flavor.name}`}
                  className="w-8 h-8 rounded-xl bg-[#FDF0EE] hover:bg-[#FBE2DF] text-[#C8554F] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
                </button>
                <span className="w-4 text-center text-[15px] font-black text-[#3B1E14] tabular-nums">
                  {count}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateMix(flavorId, 1)}
                  aria-label={`Sumar ${flavor.name}`}
                  className="w-8 h-8 rounded-xl bg-[#FDF0EE] hover:bg-[#FBE2DF] text-[#C8554F] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                </button>
              </div>
            </div>
          );
        })}

        <div className="w-full h-1.5 rounded-full bg-[#F5ECE8] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#D96863] transition-all duration-300"
            style={{width: `${progressPct}%`}}
          />
        </div>
      </div>

      {/* Entrega + Checkout CTA */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
            <Calendar className="w-4.5 h-4.5" />
          </div>
          <div>
            <p className="text-[14px] font-extrabold text-[#3B1E14]">
              Lunes 16 nov · 8:00 – 11:00 a. m.
            </p>
            <p className="text-[11.5px] text-[#7A635B]">
              Entrega refrigerada a domicilio
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onGoCheckout}
          disabled={pricing.totalCups === 0}
          className="w-full h-[48px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] disabled:bg-[#E7B5B2] text-white text-[14.5px] font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors"
        >
          <span>
            {isAuthenticated
              ? `Pagar · S/ ${pricing.finalTotal}`
              : `Pedir ahora · S/ ${pricing.finalTotal}`}
          </span>
          <ChevronRight className="w-4 h-4" />
        </button>

        {!isAuthenticated && (
          <p className="text-center text-[11.5px] text-[#8E7971]">
            Solo te pediremos tu celular al confirmar.
          </p>
        )}
      </div>
    </div>
  );
};

/* Screen 14: Checkout · Pago */
interface Screen14Props {
  packMix: PackMix;
  paymentMethod: PaymentMethodId;
  onSelectPayment: (method: PaymentMethodId) => void;
  onBack: () => void;
  onConfirmPay: () => void;
}

export const Screen14Checkout: React.FC<Screen14Props> = ({
  packMix,
  paymentMethod,
  onSelectPayment,
  onBack,
  onConfirmPay,
}) => {
  const pricing = calculatePackPricing(packMix);
  const methodName = getPaymentDisplayName(paymentMethod);

  return (
    <div className="flex-1 bg-white overflow-y-auto kefit-scroll flex flex-col justify-between px-5 pt-4 pb-4">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <BackButton onClick={onBack} label="Volver" />
          <h1 className="text-[18px] font-black text-[#3B1E14]">Checkout</h1>
        </div>

        {/* Order Summary */}
        <div className="rounded-3xl border border-[#EFE7E4] bg-white p-4">
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-dashed border-[#EFE7E4]">
            <div>
              <p className="text-[15px] font-black text-[#3B1E14]">
                Pack de Recuperación Semanal
              </p>
              <p className="text-[12.5px] text-[#7A635B] mt-0.5 tabular-nums">
                {packMix.cacao} × Cacao Chuncho · {packMix.mango} × Mango Tropical
              </p>
            </div>
            <span className="text-[15px] font-black text-[#3B1E14] tabular-nums">
              S/ {pricing.finalTotal}
            </span>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-[#F2EAE6] text-[13px]">
            <span className="text-[#7A635B]">Delivery lunes 16 de noviembre</span>
            <span className="font-extrabold text-[#C8554F]">Gratis</span>
          </div>

          <div className="flex items-center justify-between pt-3">
            <span className="text-[16px] font-black text-[#3B1E14]">Total</span>
            <span className="text-[22px] font-black text-[#3B1E14] tabular-nums">
              S/ {pricing.finalTotal}
            </span>
          </div>
        </div>

        {/* Delivery confirmation box */}
        <div className="rounded-2xl bg-[#FDF0EE] border border-[#F3C5C1] p-3.5 space-y-1.5">
          <div className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-[#C8554F] shrink-0 mt-0.5" strokeWidth={2.5} />
            <p className="text-[13px] font-extrabold text-[#3B1E14] leading-snug">
              Entrega confirmada: lunes 16 de noviembre · 8:00 – 11:00 a. m.
            </p>
          </div>
          <div className="flex items-start gap-2.5 pl-0.5">
            <MapPin className="w-3.5 h-3.5 text-[#8E7971] shrink-0 mt-0.5" />
            <p className="text-[12px] text-[#7A635B]">
              Cusco · confirmamos la ventana antes de tu pago, no después.
            </p>
          </div>
        </div>

        {/* Payment methods */}
        <div>
          <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#C8554F] mb-2.5">
            PAGA COMO PREFIERAS
          </p>

          <div
            role="radiogroup"
            aria-label="Método de pago"
            className="rounded-3xl border border-[#EFE7E4] bg-white overflow-hidden divide-y divide-[#F5EEEC]"
          >
            {PAYMENT_METHODS.map((pm) => {
              const selected = paymentMethod === pm.id;
              return (
                <button
                  key={pm.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onSelectPayment(pm.id)}
                  className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors cursor-pointer ${
                    selected ? 'bg-[#FDF0EE]/70' : 'bg-white hover:bg-[#FAF6F4]'
                  }`}
                >
                  <PaymentBadge method={pm.id} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[14.5px] font-extrabold text-[#3B1E14]">
                        {pm.name}
                      </span>
                      {pm.recommended && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FEF4E1] text-[#A86408] text-[9.5px] font-black tracking-wide">
                          RECOMENDADO
                        </span>
                      )}
                    </div>
                    <p className="text-[12px] text-[#7A635B] mt-0.5">{pm.subtitle}</p>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-[#D96863] text-white'
                        : 'border-2 border-[#E2D7D3] bg-white'
                    }`}
                  >
                    {selected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 mt-2.5 text-[12px] text-[#7A635B]">
            <span>{getPaymentQrCaption(paymentMethod)}</span>
          </div>
        </div>
      </div>

      {/* Pay CTA */}
      <div className="pt-4">
        <button
          type="button"
          onClick={onConfirmPay}
          className="w-full h-[52px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] active:scale-[0.99] text-white text-[15.5px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-all cursor-pointer tabular-nums"
        >
          Pagar S/ {pricing.finalTotal} con {methodName}
        </button>
      </div>
    </div>
  );
};

/* Screen 15: Pedido */
interface Screen15Props {
  isAuthenticated: boolean;
  packMix: PackMix;
  lastOrderConfirmed: boolean;
  onGoPack: () => void;
  onBackToStore: () => void;
  onOpenWhatsapp: () => void;
}

export const Screen15Pedido: React.FC<Screen15Props> = ({
  isAuthenticated,
  packMix,
  lastOrderConfirmed,
  onGoPack,
  onBackToStore,
  onOpenWhatsapp,
}) => {
  return (
    <div className="flex-1 bg-[#FAF8F7] overflow-y-auto kefit-scroll px-5 pt-5 pb-5 space-y-4">
      <div>
        <h1 className="text-[28px] font-black text-[#3B1E14] leading-tight">
          Pedido
        </h1>
        <p className="text-[13px] text-[#7A635B] mt-0.5">
          Estado y cuidado en frío
        </p>
      </div>

      {!isAuthenticated && !lastOrderConfirmed && (
        <div className="rounded-3xl bg-[#FDF0EE] border border-[#F3C5C1] p-4 space-y-3">
          <div>
            <p className="text-[15px] font-black text-[#3B1E14]">
              Aún no tienes pedidos
            </p>
            <p className="text-[12.5px] text-[#6E564E] mt-1">
              Arma tu pack semanal cuando quieras y regístrate solo al pagar.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoPack}
            className="w-full h-[44px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] text-white text-[13.5px] font-extrabold transition-colors cursor-pointer"
          >
            Armar mi pack
          </button>
        </div>
      )}

      {lastOrderConfirmed && (
        <div className="rounded-3xl bg-[#FDF0EE] border border-[#F3C5C1] p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-[#C8554F] font-extrabold text-[12px]">
            <Check className="w-4 h-4" strokeWidth={3} />
            <span>Pedido #K-2412 confirmado</span>
          </div>
          <p className="text-[14.5px] font-black text-[#3B1E14]">
            Lunes 16 nov · 8:00 – 11:00 a. m.
          </p>
          <p className="text-[12.5px] text-[#6E564E] tabular-nums">
            {packMix.cacao} × Cacao Chuncho · {packMix.mango} × Mango Tropical
          </p>
        </div>
      )}

      {/* Cuidado del vasito */}
      <div>
        <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#C8554F] mb-2">
          CUIDADO DEL VASITO
        </p>
        <div className="rounded-3xl bg-white border border-[#EFE7E4] divide-y divide-[#F5EEEC]">
          <div className="p-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
              <Thermometer className="w-4 h-4" />
            </div>
            <p className="text-[13px] font-bold text-[#3B1E14]">
              Guardar en nevera (2–5 °C), nunca congelar.
            </p>
          </div>
          <div className="p-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
              <Check className="w-4 h-4" />
            </div>
            <p className="text-[13px] font-bold text-[#3B1E14]">
              Agitar suavemente antes de abrir.
            </p>
          </div>
          <div className="p-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
              <Snowflake className="w-4 h-4" />
            </div>
            <p className="text-[13px] font-bold text-[#3B1E14]">
              Consumir dentro de 7 días para máxima frescura.
            </p>
          </div>
        </div>
      </div>

      {/* WhatsApp & Back to Store */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={onOpenWhatsapp}
          className="w-full rounded-2xl bg-white border border-[#EFE7E4] p-3.5 text-left flex items-center gap-3 cursor-pointer hover:border-[#D96863] transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
            <MessageCircle className="w-4.5 h-4.5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13.5px] font-extrabold text-[#3B1E14]">
              Ayuda por WhatsApp
            </p>
            <p className="text-[11.5px] text-[#7A635B]">
              Consultas sobre tu entrega
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9A857D]" />
        </button>

        <button
          type="button"
          onClick={onBackToStore}
          className="w-full h-[46px] rounded-2xl bg-[#FAF4F1] hover:bg-[#F3E7E2] text-[#3B1E14] text-[14px] font-extrabold transition-colors cursor-pointer"
        >
          Volver al inicio
        </button>
      </div>
    </div>
  );
};
