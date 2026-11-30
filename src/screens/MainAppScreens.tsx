import React from 'react';
import {
  Box,
  Calendar,
  Check,
  ChevronRight,
  Droplets,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  ShieldCheck,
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
  PRODUCTION_TIMELINE,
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
  name: string;
  avatarColor: AvatarColorId;
  goal: GoalId;
  waterGlasses: number;
  consumedCups: boolean[];
  showWelcomeToast: boolean;
  onDismissWelcomeToast: () => void;
  onToggleCup: (index: number) => void;
  onUpdateWater: (delta: number) => void;
  onSelectProduct: (flavor: FlavorId) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const Screen10Inicio: React.FC<Screen10Props> = ({
  name,
  avatarColor,
  goal,
  waterGlasses,
  consumedCups,
  showWelcomeToast,
  onDismissWelcomeToast,
  onToggleCup,
  onUpdateWater,
  onSelectProduct,
  onNavigate,
}) => {
  const firstName = getFirstName(name);
  const initial = getInitial(name);
  const consumedCount = consumedCups.filter(Boolean).length;
  const hydration = getHydrationStatus(waterGlasses, goal);
  const dailyInsight =
    (GOAL_HEALTH_INSIGHTS[goal] ?? GOAL_HEALTH_INSIGHTS.muscle)[0];

  return (
    <div className="relative flex-1 bg-[#FAF8F7] overflow-y-auto kefit-scroll px-5 pt-4 pb-5 space-y-4">
      {/* Top Floating Welcome Toast matching Screenshot 10 */}
      {showWelcomeToast ? (
        <div className="relative z-20 rounded-2xl bg-white border border-[#EFE7E4] px-4 py-3 shadow-[0_10px_28px_rgba(59,30,20,0.1)] flex items-start justify-between gap-2">
          <div>
            <p className="text-[13.5px] font-extrabold text-[#3B1E14]">
              ¡Bienvenido a Kefit, {firstName}!
            </p>
            <p className="text-[12px] text-[#7A635B] mt-0.5">
              Tu pack recomendado ya está en la pestaña Pack.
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
        <div className="flex items-center justify-between pt-0.5">
          <div>
            <p className="text-[12px] font-bold text-[#9A857D]">Buenos días, Cusco</p>
            <h1 className="text-[21px] font-black text-[#3B1E14] leading-tight">
              Hola, {firstName}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('16')}
            aria-label="Ir a mi perfil"
            className="cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-[#D96863]"
          >
            <UserAvatar initial={initial} colorId={avatarColor} size="sm" />
          </button>
        </div>
      )}

      {/* Coral Delivery Banner */}
      <button
        type="button"
        onClick={() => onNavigate('14')}
        className="w-full text-left rounded-3xl bg-[#D96863] hover:bg-[#CE5E59] text-white p-4 flex items-center gap-3.5 shadow-[0_8px_20px_rgba(217,104,99,0.22)] transition-colors cursor-pointer"
      >
        <div className="w-11 h-11 rounded-2xl bg-white/18 flex items-center justify-center shrink-0">
          <Truck className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[14.5px] font-extrabold leading-snug">
            Camioneta del lunes 16 de noviembre
          </p>
          <p className="text-[12px] text-white/90 mt-0.5">
            Tu pack llega 8:00 – 11:00 a. m.
          </p>
        </div>
        <ChevronRight className="w-5 h-5 text-white/85 shrink-0" />
      </button>

      {/* Batch Freshness Card */}
      <div className="relative rounded-3xl bg-white border border-[#EFE7E4] p-4.5 overflow-hidden shadow-[0_2px_12px_rgba(59,30,20,0.03)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#FDF0EE]"
        />

        <div className="relative z-10 flex items-start justify-between gap-2">
          <div className="flex-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF4E1] text-[#A86408] text-[11px] font-extrabold mb-2.5">
              <Snowflake className="w-3 h-3" />
              Fresco 7 días
            </span>
            <h2 className="text-[20px] leading-[1.18] font-black text-[#3B1E14]">
              Nuevo lote #K-2411 en tu nevera
            </h2>
          </div>

          <div className="flex items-center shrink-0 pt-2">
            <div className="-rotate-6 -mr-2">
              <KefitCup variant="mango" size="sm" />
            </div>
            <div className="rotate-6">
              <KefitCup variant="cacao" size="sm" />
            </div>
          </div>
        </div>

        <p className="relative z-10 text-[12.5px] leading-[1.45] text-[#7A635B] mt-2 mb-3.5">
          Producido el domingo 8 de noviembre, entregado el lunes. Ultra frescura en
          cada vasito.
        </p>

        {/* Gradient progress bar */}
        <div className="w-full h-2 rounded-full bg-[#F5ECE8] overflow-hidden mb-2">
          <div
            className="h-full rounded-full"
            style={{
              width: '86%',
              background: 'linear-gradient(90deg, #D96863 0%, #F59B23 100%)',
            }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] font-semibold text-[#8E7971]">
          <span>Cadena de frío 2–5 °C</span>
          <span className="font-bold text-[#6E564E] tabular-nums">
            6 de 7 días de frescura
          </span>
        </div>
      </div>

      {/* Weekly Cup Consumption Tracker */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 shadow-[0_2px_12px_rgba(59,30,20,0.03)]">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[14px] font-extrabold text-[#3B1E14] tabular-nums">
            {consumedCount} de 6 vasitos esta semana
          </p>
          <span className="px-2.5 py-0.5 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11px] font-extrabold">
            Activo
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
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
          <p className="text-[11px] text-[#8E7971] leading-[1.3] text-right max-w-[125px]">
            Semana del 9 al 15 · vas al día
          </p>
        </div>
      </div>

      {/* Hydration & Coach Card */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 shadow-[0_2px_12px_rgba(59,30,20,0.03)] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-2xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
              <Droplets className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <p className="text-[14px] font-extrabold text-[#3B1E14] tabular-nums">
                Hidratación: {hydration.glasses}/{hydration.targetGlasses} vasos
              </p>
              <p className="text-[11px] text-[#7A635B] tabular-nums">
                {(hydration.ml / 1000).toFixed(2)} L de {(hydration.targetMl / 1000).toFixed(2)} L hoy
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

        <div className="rounded-2xl bg-[#FAF8F7] border border-[#F1E8E4] p-3">
          <p className="text-[11px] font-extrabold text-[#A86408] uppercase tracking-wide">
            {dailyInsight.badge} · {dailyInsight.title}
          </p>
          <p className="text-[11.5px] leading-[1.4] text-[#6E564E] mt-1">
            {dailyInsight.body}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('20')}
          className="w-full h-[42px] rounded-2xl bg-[#3B1E14] hover:bg-[#4D2B1D] text-white text-[12.5px] font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#F59B23]" />
          <span>Abrir Coach de Salud y consejos</span>
          <ChevronRight className="w-4 h-4 text-white/80" />
        </button>
      </div>

      {/* Elige tu vasito */}
      <div>
        <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#C8554F] mb-2.5">
          ELIGE TU VASITO
        </p>
        <div className="grid grid-cols-2 gap-3">
          {(['cacao', 'mango'] as FlavorId[]).map((flavorId) => {
            const flavor = FLAVORS[flavorId];
            return (
              <button
                key={flavorId}
                type="button"
                onClick={() => onSelectProduct(flavorId)}
                className="relative text-left rounded-3xl p-3.5 h-[146px] overflow-hidden flex flex-col justify-between transition-transform active:scale-[0.98] cursor-pointer"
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

      {/* Por qué Kefit */}
      <div className="pb-1">
        <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#C8554F] mb-2.5">
          POR QUÉ KEFIT
        </p>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white border border-[#EFE7E4] p-3.5">
            <div className="w-8 h-8 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center mb-2">
              <Sparkles className="w-4 h-4" />
            </div>
            <p className="text-[13px] font-extrabold text-[#3B1E14]">
              10–50B UFC vivos
            </p>
            <p className="text-[11px] text-[#7A635B] mt-0.5">
              Fermentación lenta de 24 h
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#EFE7E4] p-3.5">
            <div className="w-8 h-8 rounded-xl bg-[#FEF4E1] text-[#A86408] flex items-center justify-center mb-2">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <p className="text-[13px] font-extrabold text-[#3B1E14]">10 g colágeno</p>
            <p className="text-[11px] text-[#7A635B] mt-0.5">
              Dosis clínica sin relleno
            </p>
          </div>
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
          <p className="text-[13px] text-[#7A635B] mt-0.5 leading-[1.4]">
            Dos notas, un mismo kéfir vivo · toca el vasito para ver dosis activas
          </p>
        </div>

        {/* Batch info bar */}
        <div className="rounded-2xl bg-white border border-[#EFE7E4] px-3.5 py-2.5 flex items-center gap-2.5">
          <Snowflake className="w-4 h-4 text-[#C8554F] shrink-0" />
          <p className="text-[11.5px] leading-[1.4] text-[#6E564E]">
            Lote #K-2411 · producido domingo 8 de noviembre · caduca domingo 15 de
            noviembre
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

              <div className="relative z-10 flex items-stretch justify-between gap-2">
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(flavorId)}
                        className="text-[19px] font-black leading-tight text-left hover:underline cursor-pointer"
                        style={{color: flavor.textColor}}
                      >
                        {flavor.name}
                      </button>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/25 text-[11.5px] font-extrabold tabular-nums"
                        style={{color: flavor.textColor}}
                      >
                        S/ {flavor.price}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {flavor.badges.map((b) => (
                        <span
                          key={b}
                          className="px-2.5 py-0.5 rounded-full bg-white text-[#3B1E14] text-[10.5px] font-extrabold"
                        >
                          {b}
                        </span>
                      ))}
                    </div>

                    <p
                      className="text-[12px] leading-[1.4] mt-2.5"
                      style={{color: flavor.subTextColor}}
                    >
                      {flavor.description}
                    </p>
                  </div>

                  <p
                    className="text-[11px] font-semibold mt-3 opacity-85"
                    style={{color: flavor.subTextColor}}
                  >
                    {flavor.weight}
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

        <p className="text-center text-[12px] text-[#7A635B] pt-0.5">
          Precio pack de 6: S/ 50 · ahorras S/ 4.00
        </p>
      </div>

      {/* Bottom Floating Pack Summary Bar */}
      <div className="mt-3 rounded-2xl bg-white border border-[#EFE7E4] px-4 py-3 flex items-center justify-between gap-3 shadow-[0_6px_20px_rgba(59,30,20,0.06)]">
        <div className="min-w-0">
          <p className="text-[14px] font-black text-[#3B1E14] tabular-nums">
            {pricing.totalCups} vasitos · S/ {pricing.unitTotal}
          </p>
          <p className="text-[11.5px] font-bold text-[#C8554F] truncate">
            {pricing.isCompletePack
              ? 'Pack completo: S/ 50 · ahorras S/ 4.00'
              : `Te faltan ${Math.max(0, 6 - pricing.totalCups)} para pack de S/ 50`}
          </p>
        </div>
        <button
          type="button"
          onClick={onGoPack}
          className="px-4 py-2.5 rounded-full bg-[#D96863] hover:bg-[#CA5954] text-white text-[12.5px] font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          Armar pack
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
  packMix: PackMix;
  onUpdateMix: (flavor: FlavorId, delta: number) => void;
  onGoCheckout: () => void;
}

export const Screen13PackSemanal: React.FC<Screen13Props> = ({
  packMix,
  onUpdateMix,
  onGoCheckout,
}) => {
  const pricing = calculatePackPricing(packMix);
  const progressPct = Math.min(100, (pricing.totalCups / 6) * 100);

  return (
    <div className="flex-1 bg-[#FAF8F7] overflow-y-auto kefit-scroll px-5 pt-5 pb-5 space-y-4">
      <div>
        <h1 className="text-[28px] font-black text-[#3B1E14] leading-tight">
          Pack semanal
        </h1>
        <p className="text-[13.5px] text-[#7A635B] mt-0.5">
          Tu ciclo de frescura, semana a semana
        </p>
      </div>

      {/* Hero Blush Pack Card */}
      <div className="relative rounded-3xl bg-[#FDF0EE] border border-[#F3C5C1] p-4.5 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/40"
        />
        <div className="relative z-10 flex items-start justify-between gap-2">
          <div>
            <h2 className="text-[18px] font-black text-[#3B1E14] leading-snug">
              Pack de Recuperación
              <br />
              Semanal
            </h2>
            <p className="text-[12.5px] text-[#7A635B] mt-1">
              {pricing.totalCups} vasitos · cada lunes a tu puerta
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#C8554F] text-[11.5px] font-extrabold shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D96863]" />
            Activa
          </span>
        </div>

        <div className="relative z-10 flex items-end justify-between mt-4">
          <div>
            <p className="text-[28px] font-black text-[#3B1E14] leading-none tabular-nums">
              S/ {pricing.finalTotal}{' '}
              <span className="text-[13px] font-bold text-[#7A635B]">/ semana</span>
            </p>
            <p className="text-[11.5px] text-[#9A857D] line-through mt-1 tabular-nums">
              S/ {pricing.unitTotal} unitario
            </p>
          </div>
          {pricing.savings > 0 && (
            <span className="px-3 py-1 rounded-full bg-[#FEF4E1] text-[#A86408] text-[11.5px] font-extrabold tabular-nums">
              Ahorras S/ {pricing.savings.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      {/* Tu mezcla */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#C8554F]">
            TU MEZCLA
          </p>
          <p className="text-[12px] font-extrabold text-[#C8554F] tabular-nums">
            {pricing.totalCups} de 6 vasitos
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 space-y-3.5">
          {(['cacao', 'mango'] as FlavorId[]).map((flavorId) => {
            const flavor = FLAVORS[flavorId];
            const count = packMix[flavorId];
            return (
              <div
                key={flavorId}
                className="flex items-center justify-between gap-3 pb-3 border-b border-[#F5EEEC] last:border-b-0 last:pb-0"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-[#FAF4F1] flex items-center justify-center shrink-0">
                    <KefitCup variant={flavorId} size="xs" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14.5px] font-extrabold text-[#3B1E14] truncate">
                      {flavor.name}
                    </p>
                    <p className="text-[11.5px] text-[#8E7971]">S/ 9 unitario</p>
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

          <div>
            <div className="w-full h-1.5 rounded-full bg-[#F5ECE8] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#D96863] transition-all duration-300"
                style={{width: `${progressPct}%`}}
              />
            </div>
            <p className="text-[11.5px] text-[#8E7971] mt-2">
              {pricing.isCompletePack
                ? `Mezcla completa: ${packMix.cacao} cacao + ${packMix.mango} mango (o como la dejes).`
                : `Llevas ${pricing.totalCups} vasitos (${packMix.cacao} cacao + ${packMix.mango} mango).`}
            </p>
          </div>
        </div>
      </div>

      {/* Próxima entrega + Checkout CTA */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[14.5px] font-extrabold text-[#3B1E14]">
              Próxima entrega: lunes 16 de noviembre
            </p>
            <p className="text-[12px] text-[#7A635B] mt-0.5">
              Ventana 8:00 – 11:00 a. m. · a domicilio
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11.5px] font-extrabold">
            <Truck className="w-3.5 h-3.5" />
            Camioneta del lunes
          </span>
          <span className="px-3 py-1 rounded-full border border-[#EBE2DE] text-[#6E564E] text-[11.5px] font-bold">
            Lote #K-2412
          </span>
        </div>

        <button
          type="button"
          onClick={onGoCheckout}
          disabled={pricing.totalCups === 0}
          className="w-full h-[46px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] disabled:bg-[#E7B5B2] text-white text-[14px] font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors"
        >
          <span>Confirmar y pagar S/ {pricing.finalTotal}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Cómo se hizo tu pack */}
      <div className="pb-1">
        <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#C8554F] mb-2.5">
          CÓMO SE HIZO TU PACK
        </p>
        <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 space-y-3.5">
          {PRODUCTION_TIMELINE.map((step) => (
            <div key={step.day} className="flex items-start gap-3">
              <span
                className="w-10 h-10 rounded-2xl text-[10.5px] font-black flex items-center justify-center shrink-0"
                style={{backgroundColor: step.tint, color: step.text}}
              >
                {step.day}
              </span>
              <div>
                <p className="text-[13.5px] font-extrabold text-[#3B1E14]">
                  {step.title}
                </p>
                <p className="text-[11.5px] text-[#7A635B] mt-0.5">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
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

          <div className="flex items-center gap-2 mt-3 text-[12px] text-[#7A635B]">
            <QrCode className="w-4 h-4 text-[#9A857D] shrink-0" />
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
        <p className="text-center text-[11.5px] text-[#9A857D] mt-2">
          Sin sorpresas: el monto incluye el pack y el delivery es gratis.
        </p>
      </div>
    </div>
  );
};

/* Screen 15: Pedido */
interface Screen15Props {
  packMix: PackMix;
  lastOrderConfirmed: boolean;
  onBackToStore: () => void;
  onOpenWhatsapp: () => void;
}

export const Screen15Pedido: React.FC<Screen15Props> = ({
  packMix,
  lastOrderConfirmed,
  onBackToStore,
  onOpenWhatsapp,
}) => {
  return (
    <div className="flex-1 bg-[#FAF8F7] overflow-y-auto kefit-scroll px-5 pt-5 pb-5 space-y-4">
      <div>
        <h1 className="text-[28px] font-black text-[#3B1E14] leading-tight">
          Pedido y frescura
        </h1>
        <p className="text-[13.5px] text-[#7A635B] mt-0.5">
          La Ultra Frescura, pantalla a pantalla
        </p>
      </div>

      {lastOrderConfirmed && (
        <div className="rounded-2xl bg-[#FDF0EE] border border-[#F3C5C1] px-4 py-3 flex items-center gap-2.5">
          <Check className="w-4 h-4 text-[#C8554F] shrink-0" strokeWidth={3} />
          <p className="text-[12.5px] font-extrabold text-[#3B1E14]">
            Próximo pack #K-2412 confirmado ({packMix.cacao} cacao + {packMix.mango}{' '}
            mango) para el lunes 16 de noviembre.
          </p>
        </div>
      )}

      {/* Hero Freshness Card */}
      <div className="relative rounded-3xl bg-white border border-[#EFE7E4] p-4.5 overflow-hidden shadow-[0_2px_12px_rgba(59,30,20,0.03)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#FEF4E1]/75"
        />

        <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
          <span className="px-3 py-1 rounded-full border border-[#EBE2DE] bg-white text-[#6E564E] text-[11.5px] font-extrabold">
            Lote #K-2411
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11.5px] font-extrabold">
            <Snowflake className="w-3 h-3" />
            Cadena de frío 2–5 °C
          </span>
        </div>

        <h2 className="relative z-10 text-[22px] font-black text-[#3B1E14] leading-tight">
          Tu vasito brilla hoy
        </h2>
        <p className="relative z-10 text-[13px] text-[#7A635B] mt-1 leading-[1.45] mb-3.5">
          Consúmelo hoy para el mejor sabor y la mayor carga de probióticos.
        </p>

        {/* Gradient progress bar */}
        <div className="w-full h-2 rounded-full bg-[#F5ECE8] overflow-hidden mb-2">
          <div
            className="h-full rounded-full"
            style={{
              width: '86%',
              background: 'linear-gradient(90deg, #D96863 0%, #F59B23 100%)',
            }}
          />
        </div>

        <div className="flex items-start justify-between gap-3 text-[12px] mb-3.5">
          <span className="font-extrabold text-[#C8554F]">
            6 de 7 días de frescura
          </span>
          <span className="font-extrabold text-[#3B1E14] text-right">
            Caduca domingo 15 de noviembre
          </span>
        </div>

        <div className="rounded-2xl bg-[#FAF8F7] border border-[#F1E8E4] p-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white border border-[#EFE7E4] text-[#C8554F] flex items-center justify-center shrink-0">
            <Box className="w-4 h-4" />
          </div>
          <p className="text-[12px] leading-[1.4] text-[#6E564E]">
            Entregado lunes 9 de noviembre · 8:42 a. m. · 3 cacao + 3 mango
          </p>
        </div>
      </div>

      {/* Cuidado del vasito */}
      <div>
        <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#C8554F] mb-2.5">
          CUIDADO DEL VASETO
        </p>
        <div className="rounded-3xl bg-white border border-[#EFE7E4] divide-y divide-[#F5EEEC]">
          <div className="p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
              <Thermometer className="w-4 h-4" />
            </div>
            <p className="text-[12.5px] text-[#3B1E14] leading-[1.4]">
              Mantén la cadena de frío: nevera entre 2 °C y 5 °C, nunca el congelador.
            </p>
          </div>
          <div className="p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
              <Check className="w-4 h-4" />
            </div>
            <p className="text-[12.5px] text-[#3B1E14] leading-[1.4]">
              Agita suavemente antes de abrir: el kéfir vivo se asienta con naturalidad.
            </p>
          </div>
          <div className="p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
              <Snowflake className="w-4 h-4" />
            </div>
            <p className="text-[12.5px] text-[#3B1E14] leading-[1.4]">
              Vence el domingo 15 de noviembre: 7 días exactos después de la producción.
            </p>
          </div>
        </div>
      </div>

      {/* WhatsApp & Back to Store */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 space-y-3.5">
        <button
          type="button"
          onClick={onOpenWhatsapp}
          className="w-full text-left flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#D96863] text-white flex items-center justify-center shrink-0 group-hover:bg-[#CA5954] transition-colors">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[14px] font-extrabold text-[#3B1E14]">
              ¿Dudas con tu entrega? Escríbenos por WhatsApp.
            </p>
            <p className="text-[12px] text-[#7A635B]">
              Respondemos en minutos, de lunes a sábado.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onBackToStore}
          className="w-full h-[48px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] text-white text-[14.5px] font-extrabold transition-colors cursor-pointer"
        >
          Volver a la tienda
        </button>
      </div>
    </div>
  );
};
