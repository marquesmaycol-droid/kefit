import React, {useEffect, useRef, useState} from 'react';
import {Check, MapPin, MessageCircle, Snowflake} from 'lucide-react';
import {KefitCup} from '../components/KefitCup';
import {BackButton} from '../components/ScreenChrome';
import {formatPeruvianPhone, validateOtp, validatePeruvianPhone} from '../logic/kefitStore';
import {ScreenId} from '../types/kefit';

interface Screen01Props {
  pendingCheckoutAuth?: boolean;
  packCups?: number;
  packTotalSol?: number;
  onStartSignup: () => void;
  onStartLogin: () => void;
  onBrowseAsGuest: () => void;
  onOpenTerms: () => void;
}

export const Screen01Bienvenida: React.FC<Screen01Props> = ({
  pendingCheckoutAuth = false,
  packCups = 6,
  packTotalSol = 50,
  onStartSignup,
  onStartLogin,
  onBrowseAsGuest,
  onOpenTerms,
}) => {
  return (
    <div className="relative flex-1 bg-white overflow-y-auto kefit-scroll flex flex-col justify-between px-6 pt-6 pb-5">
      {/* Subtle ambient background glow matching Screenshot 01 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[280px] h-[280px] rounded-full bg-[#FDF0EE]/70 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[180px] -left-24 w-[240px] h-[280px] rounded-full bg-[#FEF3DF]/65 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[180px] right-4 w-[82px] h-[82px] rounded-full border-[11px] border-[#FDF0EE]"
      />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between">
        <span className="text-[28px] font-black tracking-tight text-[#D96863] leading-none">
          kefit<span className="text-[#F59B23]">.</span>
        </span>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FDF8F6] border border-[#EFE4E0] text-[12px] font-bold text-[#6E564E]">
          <MapPin className="w-3.5 h-3.5 text-[#C8554F]" />
          <span>Cusco, Perú</span>
        </div>
      </header>

      {/* Center Hero */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto py-3">
        {pendingCheckoutAuth && (
          <div className="w-full rounded-2xl bg-[#FDF0EE] border border-[#F3C5C1] px-3.5 py-2.5 mb-4 text-center">
            <p className="text-[12.5px] font-extrabold text-[#C8554F]">
              Pack listo · {packCups} vasitos · S/ {packTotalSol}
            </p>
          </div>
        )}

        {/* Two tilted cups */}
        <div className="relative flex items-center justify-center w-56 h-34 mb-3">
          <div className="absolute inset-0 rounded-full bg-[#FAF6F4]/70 scale-90" />
          <div className="relative -rotate-6 -mr-1">
            <KefitCup variant="mango" size="lg" />
          </div>
          <div className="relative rotate-6 -ml-1">
            <KefitCup variant="cacao" size="lg" />
          </div>
        </div>

        <h1 className="text-[26px] leading-[1.15] font-black text-[#3B1E14] max-w-[260px] mb-2">
          {pendingCheckoutAuth ? 'Confirma tu pedido' : 'El postre que entrena contigo'}
        </h1>

        <p className="text-[13.5px] leading-[1.45] text-[#7A635B] max-w-[280px] mb-4">
          {pendingCheckoutAuth
            ? 'Ingresa tu celular para coordinar tu entrega en Cusco.'
            : 'Pudín funcional con entrega fresca cada lunes.'}
        </p>

        {!pendingCheckoutAuth && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="px-3 py-1.5 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[12px] font-extrabold">
              16 g proteína
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#FEF4E1] text-[#9A600D] text-[12px] font-extrabold">
              0 g azúcar
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[12px] font-extrabold">
              <Snowflake className="w-3.5 h-3.5" />
              Fresco 7 días
            </span>
          </div>
        )}
      </div>

      {/* Bottom CTAs */}
      <div className="relative z-10 space-y-2.5 pt-2">
        <button
          type="button"
          onClick={onStartSignup}
          className="w-full h-[50px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] active:scale-[0.99] text-white text-[15px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-all cursor-pointer"
        >
          {pendingCheckoutAuth ? 'Registrarme y confirmar pedido' : 'Crear mi cuenta'}
        </button>

        <button
          type="button"
          onClick={onStartLogin}
          className="w-full h-[48px] rounded-2xl bg-white hover:bg-[#FFF9F8] border border-[#ECE2DE] text-[#3B1E14] text-[14px] font-extrabold transition-colors cursor-pointer"
        >
          Ya tengo cuenta · Iniciar sesión
        </button>

        <button
          type="button"
          onClick={onBrowseAsGuest}
          className="w-full py-2 text-[12.5px] font-extrabold text-[#7A635B] hover:text-[#3B1E14] cursor-pointer transition-colors"
        >
          Seguir explorando sin registrarme
        </button>

        <p className="text-center text-[11px] leading-[1.45] text-[#9A857D] px-4">
          Al continuar aceptas los{' '}
          <button
            type="button"
            onClick={onOpenTerms}
            className="underline hover:text-[#3B1E14] cursor-pointer"
          >
            Términos y la Política de Privacidad
          </button>{' '}
          de Kefit.
        </p>
      </div>
    </div>
  );
};

interface Screen02Props {
  authMode: 'signup' | 'login';
  pendingCheckoutAuth?: boolean;
  phone: string;
  acceptedTerms: boolean;
  onChangeAuthMode?: (mode: 'signup' | 'login') => void;
  onChangePhone: (value: string) => void;
  onToggleTerms: () => void;
  onBack: () => void;
  onSubmit: () => void;
}

export const Screen02CrearCuenta: React.FC<Screen02Props> = ({
  authMode,
  pendingCheckoutAuth = false,
  phone,
  acceptedTerms,
  onChangeAuthMode,
  onChangePhone,
  onToggleTerms,
  onBack,
  onSubmit,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleContinue = () => {
    const check = validatePeruvianPhone(phone);
    if (!check.valid) {
      setErrorMsg(check.error || 'Número inválido.');
      return;
    }
    if (!acceptedTerms) {
      setErrorMsg('Acepta los Términos y la Política de Privacidad para continuar.');
      return;
    }
    setErrorMsg(null);
    onSubmit();
  };

  return (
    <div className="flex-1 bg-white overflow-y-auto kefit-scroll flex flex-col justify-between px-6 pt-5 pb-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <BackButton onClick={onBack} label="Volver" />
          {onChangeAuthMode && (
            <button
              type="button"
              onClick={() =>
                onChangeAuthMode(authMode === 'login' ? 'signup' : 'login')
              }
              className="px-3 py-1.5 rounded-full bg-[#FDF0EE] hover:bg-[#FBE2DF] text-[#C8554F] text-[11.5px] font-extrabold cursor-pointer transition-colors"
            >
              {authMode === 'login' ? 'Soy nuevo · Registrarme' : 'Ya tengo cuenta'}
            </button>
          )}
        </div>

        <h1 className="text-[28px] font-black text-[#3B1E14] mt-5 mb-1.5 leading-tight">
          {authMode === 'login' ? 'Inicia sesión' : 'Crea tu cuenta'}
        </h1>
        <p className="text-[14px] text-[#7A635B] mb-6">
          {pendingCheckoutAuth
            ? 'Solo te pedimos tu celular para confirmar tu pack semanal.'
            : 'Registro sin clave: solo tu celular y listo.'}
        </p>

        {/* Phone field */}
        <label
          htmlFor="kefit-phone-input"
          className="block text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#9A857D] mb-2"
        >
          CELULAR
        </label>
        <div className="flex items-center gap-3 h-[58px] px-4 rounded-2xl border border-[#EBE2DE] focus-within:border-[#D96863] bg-white transition-colors">
          <span className="text-[17px] font-extrabold text-[#9A857D] select-none">+51</span>
          <input
            id="kefit-phone-input"
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(e) => {
              setErrorMsg(null);
              onChangePhone(formatPeruvianPhone(e.target.value));
            }}
            placeholder="984 512 907"
            className="flex-1 text-[17px] font-extrabold text-[#3B1E14] bg-transparent outline-none tabular-nums"
          />
        </div>
        <p className="text-[11.5px] text-[#9A857D] mt-2 mb-5">
          9 dígitos · solo móviles peruanos
        </p>

        {/* Terms checkbox */}
        <button
          type="button"
          onClick={() => {
            setErrorMsg(null);
            onToggleTerms();
          }}
          role="checkbox"
          aria-checked={acceptedTerms}
          className="w-full flex items-start gap-3 text-left mb-5 cursor-pointer group"
        >
          <span
            className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
              acceptedTerms
                ? 'bg-[#D96863] text-white'
                : 'bg-white border-2 border-[#D9CFCB] text-transparent'
            }`}
          >
            <Check className="w-3.5 h-3.5" strokeWidth={3} />
          </span>
          <span className="text-[12.5px] leading-[1.45] text-[#6E564E]">
            Acepto los Términos y la Política de Privacidad. Usamos tu número solo
            para coordinar tu entrega.
          </span>
        </button>

        {/* WhatsApp notice */}
        <div className="rounded-2xl border border-[#EFE7E4] bg-white px-4 py-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
            <MessageCircle className="w-4 h-4" />
          </div>
          <p className="text-[12px] text-[#7A635B]">
            Coordinamos tu entrega por WhatsApp con este número.
          </p>
        </div>

        {errorMsg && (
          <p role="alert" className="mt-3 text-[12.5px] font-bold text-[#C8554F]">
            {errorMsg}
          </p>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="pt-4">
        <button
          type="button"
          onClick={handleContinue}
          className="w-full h-[52px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] active:scale-[0.99] text-white text-[15.5px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-all cursor-pointer"
        >
          Enviar código
        </button>
      </div>
    </div>
  );
};

interface Screen03Props {
  phone: string;
  otp: string[];
  onChangeOtp: (nextOtp: string[]) => void;
  onBack: () => void;
  onVerify: () => void;
  onOpenWhatsapp: () => void;
}

export const Screen03CodigoOtp: React.FC<Screen03Props> = ({
  phone,
  otp,
  onChangeOtp,
  onBack,
  onVerify,
  onOpenWhatsapp,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(29);
  const [activeIndex, setActiveIndex] = useState(5);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [secondsLeft]);

  const handleDigitChange = (idx: number, raw: string) => {
    const clean = raw.replace(/\D/g, '');
    const next = [...otp];
    if (!clean) {
      next[idx] = '';
      onChangeOtp(next);
      return;
    }
    const digit = clean.slice(-1);
    next[idx] = digit;
    onChangeOtp(next);
    setErrorMsg(null);
    if (idx < 5) {
      setActiveIndex(idx + 1);
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      setActiveIndex(idx - 1);
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (!validateOtp(otp)) {
      setErrorMsg('Ingresa los 6 dígitos del código para continuar.');
      return;
    }
    setErrorMsg(null);
    onVerify();
  };

  const formattedTime = `0:${secondsLeft.toString().padStart(2, '0')}`;

  return (
    <div className="flex-1 bg-white overflow-y-auto kefit-scroll flex flex-col justify-between px-6 pt-5 pb-4">
      <div>
        <BackButton onClick={onBack} label="Volver a crear cuenta" />

        <h1 className="text-[28px] font-black text-[#3B1E14] mt-5 mb-1.5 leading-tight">
          Verifica tu número
        </h1>
        <p className="text-[14px] text-[#7A635B] mb-6 leading-[1.45]">
          Te enviamos un código de 6 dígitos al +51 {phone}.
        </p>

        {/* 6 OTP boxes */}
        <div className="grid grid-cols-6 gap-2 mb-4">
          {otp.map((digit, idx) => {
            const isHighlighted = activeIndex === idx;
            return (
              <input
                key={idx}
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={2}
                aria-label={`Dígito ${idx + 1} del código`}
                value={digit}
                onFocus={() => setActiveIndex(idx)}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className={`h-[56px] rounded-2xl text-center text-[20px] font-black text-[#3B1E14] bg-white outline-none tabular-nums transition-all ${
                  isHighlighted
                    ? 'border-2 border-[#D96863] shadow-[0_0_0_3px_rgba(217,104,99,0.12)]'
                    : 'border border-[#EBE2DE]'
                }`}
              />
            );
          })}
        </div>

        {/* Countdown card */}
        <div className="rounded-2xl border border-[#EFE7E4] bg-white px-4 py-3.5 flex items-center justify-between shadow-[0_2px_10px_rgba(59,30,20,0.03)] mb-4">
          <span className="text-[12.5px] font-semibold text-[#7A635B] tabular-nums">
            {secondsLeft > 0
              ? `Puedes reenviar en ${formattedTime}`
              : 'Ya puedes pedir un nuevo código'}
          </span>
          <button
            type="button"
            disabled={secondsLeft > 0}
            onClick={() => setSecondsLeft(29)}
            className={`text-[12.5px] font-extrabold transition-colors ${
              secondsLeft > 0
                ? 'text-[#C6B8B3] cursor-not-allowed'
                : 'text-[#C8554F] hover:text-[#A9423D] cursor-pointer'
            }`}
          >
            Reenviar código
          </button>
        </div>

        {/* WhatsApp help link */}
        <button
          type="button"
          onClick={onOpenWhatsapp}
          className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#7A635B] hover:text-[#3B1E14] cursor-pointer"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#9A857D]" />
          <span>¿Nada? Escríbenos por WhatsApp y lo revisamos juntos.</span>
        </button>

        {errorMsg && (
          <p role="alert" className="mt-3 text-[12.5px] font-bold text-[#C8554F]">
            {errorMsg}
          </p>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="pt-4">
        <button
          type="button"
          onClick={handleVerify}
          className="w-full h-[52px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] active:scale-[0.99] text-white text-[15.5px] font-extrabold shadow-[0_6px_18px_rgba(217,104,99,0.28)] transition-all cursor-pointer"
        >
          Verificar y continuar
        </button>
        <p className="text-center text-[11.5px] text-[#9A857D] mt-2.5">
          Código de un solo uso · válido por 5 minutos.
        </p>
      </div>
    </div>
  );
};
