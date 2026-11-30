import React, {useState} from 'react';
import {
  Activity,
  Building2,
  Check,
  Dumbbell,
  Flame,
  Home,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {KefitCup} from '../components/KefitCup';
import {BackButton, StepProgressBar} from '../components/ScreenChrome';
import {AVATAR_COLORS, DISTRICTS, FLAVORS, GOALS, GYMS} from '../data/kefitData';
import {
  calculatePackPricing,
  getFirstName,
  getInitial,
  getRecommendedMix,
} from '../logic/kefitStore';
import {
  AvatarColorId,
  DistrictId,
  FlavorId,
  GoalId,
  GymId,
  PackMix,
} from '../types/kefit';

/* Screen 04: Crea tu usuario (1 de 5) */
interface Screen04Props {
  name: string;
  avatarColor: AvatarColorId;
  onChangeName: (name: string) => void;
  onChangeColor: (color: AvatarColorId) => void;
  onBack: () => void;
  onContinue: () => void;
}

export const Screen04CreaUsuario: React.FC<Screen04Props> = ({
  name,
  avatarColor,
  onChangeName,
  onChangeColor,
  onBack,
  onContinue,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const initial = getInitial(name);

  const handleNext = () => {
    if (name.trim().length < 2) {
      setErrorMsg('Escribe tu nombre para personalizar tu pack.');
      return;
    }
    setErrorMsg(null);
    onContinue();
  };

  return (
    <div className="flex-1 bg-white overflow-y-auto kefit-scroll flex flex-col justify-between px-6 pt-5 pb-4">
      <div>
        <StepProgressBar step={1} />
        <div className="mt-4">
          <BackButton onClick={onBack} label="Volver al código OTP" />
        </div>

        <h1 className="text-[28px] font-black text-[#3B1E14] mt-5 mb-1.5 leading-tight">
          ¿Cómo te llamamos?
        </h1>
        <p className="text-[14px] text-[#7A635B] mb-6">
          Tu nombre viaja con cada pack del lunes.
        </p>

        <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#9A857D] mb-3">
          ELIGE TU COLOR
        </p>
        <div className="flex items-center justify-between gap-2 mb-6">
          {AVATAR_COLORS.map((color) => {
            const selected = avatarColor === color.id;
            return (
              <button
                key={color.id}
                type="button"
                onClick={() => onChangeColor(color.id)}
                aria-label={`Color ${color.id}`}
                aria-pressed={selected}
                className={`w-11 h-11 rounded-full font-black text-[16px] flex items-center justify-center transition-all cursor-pointer ${
                  selected ? 'ring-2 ring-offset-2' : 'hover:scale-105'
                }`}
                style={{
                  backgroundColor: color.bg,
                  color: color.text,
                  ['--tw-ring-color' as string]: color.ring,
                }}
              >
                {initial}
              </button>
            );
          })}
        </div>

        <label
          htmlFor="kefit-name-input"
          className="block text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#9A857D] mb-2"
        >
          NOMBRE Y APELLIDO
        </label>
        <input
          id="kefit-name-input"
          type="text"
          value={name}
          onChange={(e) => {
            setErrorMsg(null);
            onChangeName(e.target.value);
          }}
          placeholder="Valeria Quispe"
          className="w-full h-[56px] px-4 rounded-2xl border-2 border-[#D96863] text-[16px] font-extrabold text-[#3B1E14] bg-white outline-none"
        />

        <div className="flex items-start gap-2.5 mt-4 text-[12px] leading-[1.45] text-[#8E7971]">
          <Sparkles className="w-4 h-4 text-[#9A857D] shrink-0 mt-0.5" />
          <span>
            Lo usamos para saludarte y para tu etiqueta de entrega. Nada más.
          </span>
        </div>

        {errorMsg && (
          <p role="alert" className="mt-3 text-[12.5px] font-bold text-[#C8554F]">
            {errorMsg}
          </p>
        )}
      </div>

      <div className="pt-4">
        <button
          type="button"
          onClick={handleNext}
          className="w-full h-[52px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] active:scale-[0.99] text-white text-[15.5px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-all cursor-pointer"
        >
          Continuar
        </button>
      </div>
    </div>
  );
};

/* Screen 05: Tu objetivo (2 de 5) */
interface Screen05Props {
  goal: GoalId;
  onSelectGoal: (goal: GoalId) => void;
  onBack: () => void;
  onContinue: () => void;
}

export const Screen05TuObjetivo: React.FC<Screen05Props> = ({
  goal,
  onSelectGoal,
  onBack,
  onContinue,
}) => {
  const goalIcon = (id: GoalId) => {
    if (id === 'muscle') return Dumbbell;
    if (id === 'fit') return Activity;
    return ShieldCheck;
  };

  return (
    <div className="flex-1 bg-white overflow-y-auto kefit-scroll flex flex-col justify-between px-6 pt-5 pb-4">
      <div>
        <StepProgressBar step={2} />
        <div className="mt-4">
          <BackButton onClick={onBack} label="Volver a tu usuario" />
        </div>

        <h1 className="text-[28px] font-black text-[#3B1E14] mt-5 mb-1.5 leading-tight">
          ¿Cuál es tu meta?
        </h1>
        <p className="text-[14px] text-[#7A635B] mb-6">
          Personalizamos tu pack y tus consejos con esto.
        </p>

        <div className="space-y-3" role="radiogroup" aria-label="Tu meta">
          {GOALS.map((item) => {
            const Icon = goalIcon(item.id);
            const selected = goal === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onSelectGoal(item.id)}
                className={`w-full text-left rounded-2xl p-4 flex items-center gap-3.5 transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#FDF0EE] border-[1.5px] border-[#D96863]'
                    : 'bg-white border border-[#EFE7E4] hover:border-[#DFCECA]'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                    selected
                      ? 'bg-[#D96863] text-white'
                      : 'bg-[#FDF0EE] text-[#C8554F]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-extrabold text-[#3B1E14]">{item.title}</p>
                  <p className="text-[12.5px] text-[#7A635B] leading-[1.35] mt-0.5">
                    {item.subtitle}
                  </p>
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
      </div>

      <div className="pt-4">
        <button
          type="button"
          onClick={onContinue}
          className="w-full h-[52px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] active:scale-[0.99] text-white text-[15.5px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-all cursor-pointer"
        >
          Continuar
        </button>
        <p className="text-center text-[11.5px] text-[#9A857D] mt-2.5">
          Define tu primer pack recomendado.
        </p>
      </div>
    </div>
  );
};

/* Screen 06: Tu gimnasio (3 de 5) */
interface Screen06Props {
  gym: GymId;
  onSelectGym: (gym: GymId) => void;
  onBack: () => void;
  onContinue: () => void;
}

export const Screen06TuGimnasio: React.FC<Screen06Props> = ({
  gym,
  onSelectGym,
  onBack,
  onContinue,
}) => {
  const gymIcon = (id: GymId) => {
    if (id === 'smartfit') return Building2;
    if (id === 'crossfit') return Flame;
    if (id === 'barrio') return Dumbbell;
    return Home;
  };

  return (
    <div className="flex-1 bg-white overflow-y-auto kefit-scroll flex flex-col justify-between px-6 pt-5 pb-4">
      <div>
        <StepProgressBar step={3} />
        <div className="mt-4">
          <BackButton onClick={onBack} label="Volver a tu objetivo" />
        </div>

        <h1 className="text-[28px] font-black text-[#3B1E14] mt-5 mb-1.5 leading-tight">
          ¿Dónde entrenas?
        </h1>
        <p className="text-[14px] text-[#7A635B] mb-5 leading-[1.45]">
          Tu gimnasio define la ruta de la camioneta del lunes.
        </p>

        <div className="space-y-2.5" role="radiogroup" aria-label="Tu gimnasio">
          {GYMS.map((item) => {
            const Icon = gymIcon(item.id);
            const selected = gym === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onSelectGym(item.id)}
                className={`w-full text-left rounded-2xl p-3.5 flex items-center gap-3.5 transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#FDF0EE] border-[1.5px] border-[#D96863]'
                    : 'bg-white border border-[#EFE7E4] hover:border-[#DFCECA]'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    selected
                      ? 'bg-[#D96863] text-white'
                      : 'bg-[#FDF0EE] text-[#C8554F]'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14.5px] font-extrabold text-[#3B1E14]">{item.title}</p>
                  <p className="text-[12px] text-[#7A635B] leading-[1.35] mt-0.5">
                    {item.subtitle}
                  </p>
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

        <p className="text-[12px] text-[#9A857D] mt-3.5">
          Puedes cambiarlo después en tu perfil.
        </p>
      </div>

      <div className="pt-4">
        <button
          type="button"
          onClick={onContinue}
          className="w-full h-[52px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] active:scale-[0.99] text-white text-[15.5px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-all cursor-pointer"
        >
          Continuar
        </button>
        <p className="text-center text-[11.5px] text-[#9A857D] mt-2.5">
          Nos ayuda a acercar la camioneta a tu ruta.
        </p>
      </div>
    </div>
  );
};

/* Screen 07: Tu sabor inicial (4 de 5) */
interface Screen07Props {
  favoriteFlavor: FlavorId;
  onSelectFlavor: (flavor: FlavorId) => void;
  onBack: () => void;
  onContinue: () => void;
}

export const Screen07SaborInicial: React.FC<Screen07Props> = ({
  favoriteFlavor,
  onSelectFlavor,
  onBack,
  onContinue,
}) => {
  const flavorsList = [FLAVORS.cacao, FLAVORS.mango];

  return (
    <div className="flex-1 bg-white overflow-y-auto kefit-scroll flex flex-col justify-between px-6 pt-5 pb-4">
      <div>
        <StepProgressBar step={4} />
        <div className="mt-4">
          <BackButton onClick={onBack} label="Volver a tu gimnasio" />
        </div>

        <h1 className="text-[28px] font-black text-[#3B1E14] mt-5 mb-1.5 leading-[1.15]">
          ¿Con qué
          <br />
          sabor empiezas?
        </h1>
        <p className="text-[14px] text-[#7A635B] mb-5">
          Elige tu favorito y armamos tu primer pack.
        </p>

        <div className="space-y-3.5" role="radiogroup" aria-label="Sabor inicial">
          {flavorsList.map((flavor) => {
            const selected = favoriteFlavor === flavor.id;
            const isCacao = flavor.id === 'cacao';
            return (
              <button
                key={flavor.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onSelectFlavor(flavor.id)}
                className={`w-full text-left rounded-[26px] p-4 flex items-center gap-3.5 transition-all cursor-pointer ${
                  selected
                    ? 'ring-2 ring-offset-2 ring-[#D96863]'
                    : 'opacity-95 hover:opacity-100'
                }`}
                style={{backgroundColor: flavor.cardBg}}
              >
                <div className="w-[74px] h-[94px] rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <KefitCup variant={flavor.id} size="md" />
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className="text-[17px] font-black leading-tight"
                    style={{color: flavor.textColor}}
                  >
                    {flavor.name}
                  </p>
                  <p
                    className="text-[12px] leading-[1.4] mt-1 mb-2.5"
                    style={{color: flavor.subTextColor}}
                  >
                    {flavor.description}
                  </p>
                  <span className="inline-block px-3 py-1 rounded-full bg-white text-[#3B1E14] text-[11px] font-extrabold">
                    {flavor.badges.join(' · ')}
                  </span>
                </div>

                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    selected
                      ? 'bg-white text-[#3B1E14]'
                      : isCacao
                        ? 'border-2 border-white/60'
                        : 'border-2 border-white/80'
                  }`}
                >
                  {selected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-4">
        <button
          type="button"
          onClick={onContinue}
          className="w-full h-[52px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] active:scale-[0.99] text-white text-[15.5px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-all cursor-pointer"
        >
          Continuar
        </button>
        <p className="text-center text-[11.5px] text-[#9A857D] mt-2.5">
          Luego lo mezclas como quieras en tu pack semanal.
        </p>
      </div>
    </div>
  );
};

/* Screen 08: Dirección de entrega (5 de 5) */
interface Screen08Props {
  street: string;
  district: DistrictId;
  reference: string;
  onUpdateAddress: (patch: {
    street?: string;
    district?: DistrictId;
    reference?: string;
  }) => void;
  onBack: () => void;
  onContinue: () => void;
}

export const Screen08DireccionEntrega: React.FC<Screen08Props> = ({
  street,
  district,
  reference,
  onUpdateAddress,
  onBack,
  onContinue,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleNext = () => {
    if (!street.trim()) {
      setErrorMsg('Ingresa tu calle y número para programar la entrega.');
      return;
    }
    setErrorMsg(null);
    onContinue();
  };

  return (
    <div className="flex-1 bg-white overflow-y-auto kefit-scroll flex flex-col justify-between px-6 pt-5 pb-4">
      <div>
        <StepProgressBar step={5} />
        <div className="mt-4">
          <BackButton onClick={onBack} label="Volver al sabor inicial" />
        </div>

        <h1 className="text-[28px] font-black text-[#3B1E14] mt-4 mb-1 leading-tight">
          ¿Dónde te entregamos?
        </h1>
        <p className="text-[13.5px] text-[#7A635B] mb-5">
          La camioneta llega los lunes de 8:00 a 11:00 a. m.
        </p>

        <label
          htmlFor="kefit-street-input"
          className="block text-[10.5px] font-extrabold tracking-[0.12em] uppercase text-[#9A857D] mb-1.5"
        >
          CALLE Y NÚMERO
        </label>
        <input
          id="kefit-street-input"
          type="text"
          value={street}
          onChange={(e) => {
            setErrorMsg(null);
            onUpdateAddress({street: e.target.value});
          }}
          placeholder="Av. La Cultura 1208"
          className="w-full h-[50px] px-4 rounded-2xl border border-[#EBE2DE] focus:border-[#D96863] text-[15px] font-extrabold text-[#3B1E14] bg-white outline-none mb-4"
        />

        <p className="text-[10.5px] font-extrabold tracking-[0.12em] uppercase text-[#9A857D] mb-2">
          DISTRITO
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {DISTRICTS.map((item) => {
            const selected = district === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => onUpdateAddress({district: item})}
                className={`px-4 py-2 rounded-full text-[12.5px] font-extrabold transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#D96863] text-white shadow-[0_2px_8px_rgba(217,104,99,0.28)]'
                    : 'bg-white border border-[#EBE2DE] text-[#6E564E] hover:border-[#D96863]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <label
          htmlFor="kefit-ref-input"
          className="block text-[10.5px] font-extrabold tracking-[0.12em] uppercase text-[#9A857D] mb-1.5"
        >
          REFERENCIA (OPCIONAL)
        </label>
        <input
          id="kefit-ref-input"
          type="text"
          value={reference}
          onChange={(e) => onUpdateAddress({reference: e.target.value})}
          placeholder="Portón verde, 2.° piso"
          className="w-full h-[50px] px-4 rounded-2xl border border-[#EBE2DE] focus:border-[#D96863] text-[14.5px] font-bold text-[#3B1E14] bg-white outline-none mb-4"
        />

        {/* Coverage box */}
        <div className="rounded-2xl bg-[#FDF0EE] border border-[#F3C5C1] p-3.5 flex items-start gap-2.5 mb-3">
          <MapPin className="w-4 h-4 text-[#C8554F] shrink-0 mt-0.5" />
          <p className="text-[12px] leading-[1.45] text-[#6E564E]">
            Cobertura: Cusco Centro, Wanchaq, San Sebastián y Santiago. Tu primer
            delivery sería el lunes 16 de noviembre.
          </p>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              onUpdateAddress({
                street: 'Av. La Cultura 1208',
                district: 'Wanchaq',
                reference: 'Portón verde, 2.° piso',
              });
            }}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#C8554F] hover:text-[#A9423D] cursor-pointer py-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Rellenar con un ejemplo</span>
          </button>
        </div>

        {errorMsg && (
          <p role="alert" className="mt-2 text-[12.5px] font-bold text-[#C8554F]">
            {errorMsg}
          </p>
        )}
      </div>

      <div className="pt-3">
        <button
          type="button"
          onClick={handleNext}
          className="w-full h-[52px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] active:scale-[0.99] text-white text-[15.5px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-all cursor-pointer"
        >
          Continuar
        </button>
        <p className="text-center text-[11.5px] text-[#9A857D] mt-2">
          Sin sorpresas: confirmamos la zona antes de tu primer pago.
        </p>
      </div>
    </div>
  );
};

/* Screen 09: Todo listo */
interface Screen09Props {
  name: string;
  goal: GoalId;
  gym: GymId;
  favoriteFlavor: FlavorId;
  packMix?: PackMix;
  pendingCheckoutAuth?: boolean;
  district: DistrictId;
  onFinishOnboarding: () => void;
}

export const Screen09TodoListo: React.FC<Screen09Props> = ({
  name,
  goal,
  gym,
  favoriteFlavor,
  packMix,
  pendingCheckoutAuth = false,
  district,
  onFinishOnboarding,
}) => {
  const firstName = getFirstName(name);
  const goalTitle = GOALS.find((g) => g.id === goal)?.title || 'Ganar músculo';
  const gymTitle = GYMS.find((g) => g.id === gym)?.title || 'Smart Fit';
  const activeMix =
    pendingCheckoutAuth && packMix ? packMix : getRecommendedMix(favoriteFlavor);
  const pricing = calculatePackPricing(activeMix);

  return (
    <div className="flex-1 bg-white overflow-y-auto kefit-scroll flex flex-col justify-between px-6 pt-8 pb-4">
      <div className="flex flex-col items-center">
        {/* Hero check emblem */}
        <div className="relative mb-4">
          <div className="w-[74px] h-[74px] rounded-full bg-[#D96863] flex items-center justify-center shadow-[0_10px_24px_rgba(217,104,99,0.28)]">
            <Check className="w-9 h-9 text-white" strokeWidth={3} />
          </div>
          <span className="absolute -top-0.5 -right-1.5 w-4 h-4 rounded-full bg-[#F59B23]" />
          <span className="absolute -bottom-1 -left-2 w-3 h-3 rounded-full bg-[#FBE5E2]" />
        </div>

        <h1 className="text-[28px] font-black text-[#3B1E14] text-center leading-tight mb-1.5">
          ¡Listo, {firstName}!
        </h1>
        <p className="text-[13.5px] text-[#7A635B] text-center max-w-[270px] leading-[1.45] mb-5">
          {pendingCheckoutAuth
            ? 'Tu cuenta y tu pack ya están listos. Solo queda confirmar el pago.'
            : 'Tu primera semana ya está armada. Revisa y empieza cuando quieras.'}
        </p>

        {/* Summary Card */}
        <div className="w-full rounded-3xl border border-[#EFE7E4] bg-white overflow-hidden shadow-[0_4px_18px_rgba(59,30,20,0.04)]">
          <div className="bg-[#FDF0EE] px-4 py-3 flex items-center justify-between">
            <span className="text-[13.5px] font-extrabold text-[#3B1E14]">
              Pack de Recuperación Semanal
            </span>
            <span className="text-[12.5px] font-extrabold text-[#C8554F] tabular-nums">
              {pricing.totalCups} vasitos
            </span>
          </div>

          <div className="px-4 divide-y divide-[#F5EEEC]">
            <div className="py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#9A857D]">
                  TU META
                </p>
                <p className="text-[13.5px] font-extrabold text-[#3B1E14]">{goalTitle}</p>
              </div>
            </div>

            <div className="py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
                <Dumbbell className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#9A857D]">
                  ENTRENAS EN
                </p>
                <p className="text-[13.5px] font-extrabold text-[#3B1E14]">{gymTitle}</p>
              </div>
            </div>

            <div className="py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
                <Check className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#9A857D]">
                  {pendingCheckoutAuth ? 'TU PACK ELEGIDO' : 'TU PACK RECOMENDADO'}
                </p>
                <p className="text-[13.5px] font-extrabold text-[#3B1E14] tabular-nums">
                  {activeMix.cacao} × Cacao · {activeMix.mango} × Mango
                </p>
              </div>
            </div>

            <div className="py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#9A857D]">
                  ENTREGA
                </p>
                <p className="text-[13.5px] font-extrabold text-[#3B1E14]">
                  {district} · lun 16 de noviembre
                </p>
              </div>
            </div>

            <div className="py-3.5 flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#7A635B]">
                Precio del pack · delivery gratis
              </span>
              <span className="text-[18px] font-black text-[#3B1E14] tabular-nums">
                S/ {pricing.finalTotal}
              </span>
            </div>
          </div>
        </div>

        <p className="text-[11.5px] text-[#9A857D] mt-3.5 text-center">
          Todo esto se puede cambiar después en tu perfil.
        </p>
      </div>

      <div className="pt-4">
        <button
          type="button"
          onClick={onFinishOnboarding}
          className="w-full h-[52px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] active:scale-[0.99] text-white text-[15.5px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-all cursor-pointer tabular-nums"
        >
          {pendingCheckoutAuth
            ? `Ir a pagar S/ ${pricing.finalTotal}`
            : 'Empezar mi semana'}
        </button>
      </div>
    </div>
  );
};
