import React, {useState} from 'react';
import {
  Bell,
  Check,
  ChevronRight,
  CreditCard,
  Droplets,
  FileText,
  LogIn,
  LogOut,
  MapPin,
  MessageCircle,
  Pencil,
  Plus,
  Settings,
  Snowflake,
  Sparkles,
  Truck,
} from 'lucide-react';
import {PaymentBadge, UserAvatar} from '../components/KefitCup';
import {PWAInstallButton} from '../components/PWAInstallBanner';
import {BackButton} from '../components/ScreenChrome';
import {
  AVATAR_COLORS,
  DISTRICTS,
  FLAVORS,
  GOALS,
  PAYMENT_METHODS,
} from '../data/kefitData';
import {
  calculatePackPricing,
  getFirstName,
  getInitial,
  getPaymentDisplayName,
  HYDRATION_INTERVAL_OPTIONS,
} from '../logic/kefitStore';
import {WebNotificationPermissionState} from '../logic/webNotifications';
import {
  AddressItem,
  AvatarColorId,
  DistrictId,
  FlavorId,
  GoalId,
  HydrationIntervalMinutes,
  NotificationSettings,
  PackMix,
  PaymentMethodId,
  ScreenId,
} from '../types/kefit';

/* Screen 16: Perfil */
interface Screen16Props {
  isAuthenticated: boolean;
  name: string;
  phone: string;
  avatarColor: AvatarColorId;
  goal: GoalId;
  packMix: PackMix;
  paymentMethod: PaymentMethodId;
  lastOrderConfirmed: boolean;
  onSelectGoal: (goal: GoalId) => void;
  onStartAuth: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const Screen16Perfil: React.FC<Screen16Props> = ({
  isAuthenticated,
  name,
  phone,
  avatarColor,
  goal,
  packMix,
  paymentMethod,
  lastOrderConfirmed,
  onSelectGoal,
  onStartAuth,
  onNavigate,
}) => {
  const firstName = getFirstName(name);
  const initial = isAuthenticated ? getInitial(name) : 'K';
  const pricing = calculatePackPricing(packMix);
  const methodName = getPaymentDisplayName(paymentMethod);

  return (
    <div className="flex-1 bg-[#FAF8F7] overflow-y-auto kefit-scroll px-5 pt-5 pb-5 space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <UserAvatar initial={initial} colorId={avatarColor} size="md" />
          <div className="min-w-0">
            <h1 className="text-[20px] font-black text-[#3B1E14] truncate leading-tight">
              {isAuthenticated ? `Hola, ${firstName}` : 'Modo invitado'}
            </h1>
            <p className="text-[12.5px] text-[#7A635B] tabular-nums truncate">
              {isAuthenticated ? `+51 ${phone}` : 'Explora sin registro'}
            </p>
          </div>
        </div>
        {isAuthenticated ? (
          <span className="px-3 py-1 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11px] font-extrabold whitespace-nowrap shrink-0">
            Miembro
          </span>
        ) : (
          <button
            type="button"
            onClick={onStartAuth}
            className="px-3.5 py-2 rounded-full bg-[#D96863] hover:bg-[#CA5954] text-white text-[12px] font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Entrar
          </button>
        )}
      </div>

      {/* Editable Goal Selector */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 space-y-2.5">
        <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#C8554F]">
          TU META DE SALUD
        </p>
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Tu meta de salud">
          {GOALS.map((g) => {
            const active = goal === g.id;
            return (
              <button
                key={g.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectGoal(g.id)}
                className={`px-3 py-1.5 rounded-full text-[11.5px] font-extrabold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#D96863] text-white'
                    : 'bg-[#FAF4F1] text-[#6E564E] hover:bg-[#F3E7E2]'
                }`}
              >
                {g.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Pack Summary */}
      {isAuthenticated || lastOrderConfirmed ? (
        <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[14.5px] font-black text-[#3B1E14]">
              Pack semanal · S/ {pricing.finalTotal}
            </p>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11px] font-extrabold">
              Activa
            </span>
          </div>
          <p className="text-[12px] text-[#7A635B] tabular-nums">
            {packMix.cacao} cacao + {packMix.mango} mango · lunes 8:00 – 11:00 a. m. · {methodName}
          </p>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onNavigate('13')}
          className="w-full rounded-3xl bg-[#FDF0EE] border border-[#F3C5C1] p-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#FBE7E4] transition-colors"
        >
          <div>
            <p className="text-[14.5px] font-black text-[#3B1E14]">
              Tu pack · S/ {pricing.finalTotal}
            </p>
            <p className="text-[12px] text-[#6E564E] mt-0.5">
              {pricing.totalCups} vasitos · regístrate solo al pedir
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#C8554F] shrink-0" />
        </button>
      )}

      {/* Essential Menu Links */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] divide-y divide-[#F5EEEC] overflow-hidden">
        <button
          type="button"
          onClick={() => onNavigate('20')}
          className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#FAF6F4] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FEF4E1] text-[#A86408] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[14px] font-extrabold text-[#3B1E14]">
                Coach de Salud y agua
              </p>
              <p className="text-[11.5px] text-[#7A635B]">
                Metas de agua, recordatorios y chat
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9A857D]" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('19')}
          className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#FAF6F4] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[14px] font-extrabold text-[#3B1E14]">
                Ajustes y pago
              </p>
              <p className="text-[11.5px] text-[#7A635B]">
                Avisos y método ({methodName})
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9A857D]" />
        </button>

        {isAuthenticated && (
          <>
            <button
              type="button"
              onClick={() => onNavigate('18')}
              className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#FAF6F4] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[14px] font-extrabold text-[#3B1E14]">
                    Direcciones de entrega
                  </p>
                  <p className="text-[11.5px] text-[#7A635B]">
                    Casa, gimnasio o nueva dirección
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#9A857D]" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('17')}
              className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#FAF6F4] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
                  <Pencil className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[14px] font-extrabold text-[#3B1E14]">
                    Editar perfil
                  </p>
                  <p className="text-[11.5px] text-[#7A635B]">
                    Nombre, color y preferencias
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#9A857D]" />
            </button>
          </>
        )}

        <PWAInstallButton variant="row" />
      </div>
    </div>
  );
};

/* Screen 17: Editar perfil */
interface Screen17Props {
  name: string;
  phone: string;
  avatarColor: AvatarColorId;
  goal: GoalId;
  favoriteFlavor: FlavorId;
  onSave: (patch: {
    name: string;
    avatarColor: AvatarColorId;
    goal: GoalId;
    favoriteFlavor: FlavorId;
  }) => void;
  onBack: () => void;
  onOpenWhatsapp: () => void;
}

export const Screen17EditarPerfil: React.FC<Screen17Props> = ({
  name,
  phone,
  avatarColor,
  goal,
  favoriteFlavor,
  onSave,
  onBack,
  onOpenWhatsapp,
}) => {
  const [draftName, setDraftName] = useState(name);
  const [draftColor, setDraftColor] = useState(avatarColor);
  const [draftGoal, setDraftGoal] = useState(goal);
  const [draftFlavor, setDraftFlavor] = useState(favoriteFlavor);

  const isDirty =
    draftName !== name ||
    draftColor !== avatarColor ||
    draftGoal !== goal ||
    draftFlavor !== favoriteFlavor;

  const initial = getInitial(draftName);

  const handleSave = () => {
    if (!draftName.trim()) return;
    onSave({
      name: draftName.trim(),
      avatarColor: draftColor,
      goal: draftGoal,
      favoriteFlavor: draftFlavor,
    });
  };

  return (
    <div className="flex-1 bg-white overflow-y-auto kefit-scroll flex flex-col justify-between px-5 pt-4 pb-4">
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <BackButton onClick={onBack} label="Volver al perfil" />
          <h1 className="text-[18px] font-black text-[#3B1E14]">Editar perfil</h1>
        </div>

        {/* Color picker */}
        <div>
          <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#9A857D] mb-2.5">
            TU COLOR
          </p>
          <div className="flex items-center justify-between gap-2">
            {AVATAR_COLORS.map((color) => {
              const selected = draftColor === color.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => setDraftColor(color.id)}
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
        </div>

        {/* Name */}
        <div>
          <label
            htmlFor="edit-profile-name"
            className="block text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#9A857D] mb-1.5"
          >
            NOMBRE Y APELLIDO
          </label>
          <input
            id="edit-profile-name"
            type="text"
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            className="w-full h-[52px] px-4 rounded-2xl border border-[#EBE2DE] focus:border-[#D96863] text-[15px] font-extrabold text-[#3B1E14] bg-white outline-none"
          />
        </div>

        {/* Verified phone */}
        <div>
          <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#9A857D] mb-1.5">
            CELULAR
          </p>
          <div className="h-[52px] px-4 rounded-2xl bg-[#FAF8F7] border border-[#EFE7E4] flex items-center justify-between">
            <span className="text-[15px] font-extrabold text-[#8E7971] tabular-nums">
              +51 {phone}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11px] font-extrabold">
              <Check className="w-3 h-3" strokeWidth={3} />
              Verificado
            </span>
          </div>
          <p className="text-[11.5px] text-[#9A857D] mt-1.5 leading-[1.4]">
            Tu número es tu cuenta: para cambiarlo{' '}
            <button
              type="button"
              onClick={onOpenWhatsapp}
              className="underline hover:text-[#3B1E14] cursor-pointer"
            >
              escríbenos por WhatsApp
            </button>
            .
          </p>
        </div>

        {/* Goal */}
        <div>
          <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#9A857D] mb-2">
            TU META
          </p>
          <div className="flex flex-wrap gap-2">
            {GOALS.map((g) => {
              const selected = draftGoal === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setDraftGoal(g.id)}
                  className={`px-4 py-2 rounded-full text-[12.5px] font-extrabold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#D96863] text-white'
                      : 'bg-white border border-[#EBE2DE] text-[#6E564E] hover:border-[#D96863]'
                  }`}
                >
                  {g.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Favorite Flavor */}
        <div>
          <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#9A857D] mb-2">
            SABOR FAVORITO
          </p>
          <div className="flex flex-wrap gap-2">
            {(['cacao', 'mango'] as FlavorId[]).map((id) => {
              const selected = draftFlavor === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDraftFlavor(id)}
                  className={`px-4 py-2 rounded-full text-[12.5px] font-extrabold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#D96863] text-white'
                      : 'bg-white border border-[#EBE2DE] text-[#6E564E] hover:border-[#D96863]'
                  }`}
                >
                  {FLAVORS[id].name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Save button */}
      <div className="pt-5">
        <button
          type="button"
          onClick={handleSave}
          className={`w-full h-[52px] rounded-2xl text-white text-[15px] font-extrabold transition-all cursor-pointer ${
            isDirty
              ? 'bg-[#D96863] hover:bg-[#CA5954] shadow-[0_6px_18px_rgba(217,104,99,0.28)]'
              : 'bg-[#EBB6B3] hover:bg-[#D96863]'
          }`}
        >
          Guardar cambios
        </button>
      </div>
    </div>
  );
};

/* Screen 18: Direcciones */
interface Screen18Props {
  addresses: AddressItem[];
  onSetDefaultAddress: (id: string) => void;
  onAddAddress: (addr: Omit<AddressItem, 'id' | 'isDefault'>) => void;
  onBack: () => void;
}

export const Screen18Direcciones: React.FC<Screen18Props> = ({
  addresses,
  onSetDefaultAddress,
  onAddAddress,
  onBack,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [label, setLabel] = useState('Oficina');
  const [street, setStreet] = useState('');
  const [district, setDistrict] = useState<DistrictId>('Wanchaq');
  const [reference, setReference] = useState('');

  const handleSaveNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!street.trim()) return;
    onAddAddress({
      label: label.trim() || 'Otro',
      street: street.trim(),
      district,
      reference: reference.trim() || 'Sin referencia',
    });
    setStreet('');
    setReference('');
    setShowAddForm(false);
  };

  return (
    <div className="flex-1 bg-white overflow-y-auto kefit-scroll px-5 pt-4 pb-5 space-y-4">
      <div className="flex items-center gap-3">
        <BackButton onClick={onBack} label="Volver al perfil" />
        <h1 className="text-[18px] font-black text-[#3B1E14]">
          Direcciones de entrega
        </h1>
      </div>

      {/* Address Cards */}
      <div className="space-y-3" role="radiogroup" aria-label="Direcciones guardadas">
        {addresses.map((addr) => {
          const selected = addr.isDefault;
          return (
            <button
              key={addr.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSetDefaultAddress(addr.id)}
              className={`w-full text-left rounded-3xl p-4 flex items-start gap-3 transition-all cursor-pointer ${
                selected
                  ? 'bg-[#FDF0EE] border-[1.5px] border-[#D96863]'
                  : 'bg-white border border-[#EFE7E4] hover:border-[#DFCECA]'
              }`}
            >
              <div
                className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                  selected
                    ? 'bg-[#D96863] text-white'
                    : 'border-2 border-[#E2D7D3] bg-white'
                }`}
              >
                {selected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[15px] font-black text-[#3B1E14]">
                    {addr.label}
                  </span>
                  {selected && (
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[#C8554F] text-[10.5px] font-extrabold">
                      Predeterminada
                    </span>
                  )}
                </div>
                <p className="text-[13px] font-bold text-[#6E564E] mt-1">
                  {addr.street} · {addr.district}
                </p>
                <p className="text-[12px] text-[#8E7971] mt-0.5">
                  Ref: {addr.reference}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Add new address */}
      {!showAddForm ? (
        <button
          type="button"
          onClick={() => setShowAddForm(true)}
          className="w-full h-[54px] rounded-2xl border-2 border-dashed border-[#E6D6D2] hover:border-[#D96863] text-[#3B1E14] text-[14px] font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4 text-[#C8554F]" />
          <span>Agregar nueva dirección</span>
        </button>
      ) : (
        <form
          onSubmit={handleSaveNew}
          className="rounded-3xl border border-[#EFE7E4] bg-[#FAF8F7] p-4 space-y-3"
        >
          <p className="text-[13.5px] font-black text-[#3B1E14]">Nueva dirección</p>
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Etiqueta (ej. Oficina)"
            className="w-full h-[44px] px-3.5 rounded-xl border border-[#EBE2DE] bg-white text-[13.5px] font-bold outline-none focus:border-[#D96863]"
          />
          <input
            type="text"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            placeholder="Calle y número (ej. Av. Pardo 540)"
            required
            className="w-full h-[44px] px-3.5 rounded-xl border border-[#EBE2DE] bg-white text-[13.5px] font-bold outline-none focus:border-[#D96863]"
          />
          <div className="flex flex-wrap gap-1.5">
            {DISTRICTS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDistrict(d)}
                className={`px-3 py-1 rounded-full text-[11.5px] font-extrabold cursor-pointer ${
                  district === d
                    ? 'bg-[#D96863] text-white'
                    : 'bg-white border border-[#EBE2DE] text-[#6E564E]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Referencia (opcional)"
            className="w-full h-[44px] px-3.5 rounded-xl border border-[#EBE2DE] bg-white text-[13.5px] font-bold outline-none focus:border-[#D96863]"
          />
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="flex-1 h-[42px] rounded-xl border border-[#EBE2DE] bg-white text-[13px] font-extrabold text-[#6E564E] cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 h-[42px] rounded-xl bg-[#D96863] text-white text-[13px] font-extrabold cursor-pointer"
            >
              Guardar
            </button>
          </div>
        </form>
      )}

      {/* Coverage notice */}
      <div className="rounded-2xl border border-[#EFE7E4] bg-white p-4 flex items-start gap-3">
        <Truck className="w-4 h-4 text-[#C8554F] shrink-0 mt-0.5" />
        <p className="text-[12px] leading-[1.45] text-[#7A635B]">
          La camioneta entrega los lunes de 8:00 a 11:00 a. m. Cobertura: Cusco Centro,
          Wanchaq, San Sebastián y Santiago.
        </p>
      </div>
    </div>
  );
};

/* Screen 19: Ajustes y pago */
type BasicNotificationKey = 'mondayReminder' | 'freshnessAlert' | 'whatsappPromos';

interface Screen19Props {
  isAuthenticated: boolean;
  goal: GoalId;
  notifications: NotificationSettings;
  paymentMethod: PaymentMethodId;
  notificationPermission: WebNotificationPermissionState;
  notificationFeedback: string | null;
  onToggleNotification: (key: BasicNotificationKey) => void;
  onToggleHydrationReminder: () => void;
  onChangeHydrationInterval: (minutes: HydrationIntervalMinutes) => void;
  onSendTestWaterNotification: () => void;
  onSelectPayment: (method: PaymentMethodId) => void;
  onBack: () => void;
  onOpenWhatsapp: () => void;
  onOpenTerms: () => void;
  onStartAuth: () => void;
  onLogout: () => void;
}

export const Screen19AjustesPago: React.FC<Screen19Props> = ({
  isAuthenticated,
  goal,
  notifications,
  paymentMethod,
  notificationPermission,
  notificationFeedback,
  onToggleNotification,
  onToggleHydrationReminder,
  onChangeHydrationInterval,
  onSendTestWaterNotification,
  onSelectPayment,
  onBack,
  onOpenWhatsapp,
  onOpenTerms,
  onStartAuth,
  onLogout,
}) => {
  const methodName = getPaymentDisplayName(paymentMethod);
  const goalTitle = GOALS.find((g) => g.id === goal)?.title || 'Ganar músculo';

  const toggleRows: Array<{
    key: BasicNotificationKey;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{className?: string}>;
  }> = [
    {
      key: 'mondayReminder',
      title: 'Aviso del lunes',
      subtitle: 'Tu delivery, domingo a las 6:00 p. m.',
      icon: Truck,
    },
    {
      key: 'freshnessAlert',
      title: 'Alerta de frescura',
      subtitle: 'Te avisamos el día 5 de 7 para consumirlo brillante.',
      icon: Snowflake,
    },
    {
      key: 'whatsappPromos',
      title: 'Promos por WhatsApp',
      subtitle: 'Máximo un mensaje por semana. Palabra firme.',
      icon: MessageCircle,
    },
  ];

  return (
    <div className="flex-1 bg-[#FAF8F7] overflow-y-auto kefit-scroll px-5 pt-4 pb-5 space-y-5">
      <div className="flex items-center gap-3">
        <BackButton onClick={onBack} label="Volver al perfil" />
        <h1 className="text-[18px] font-black text-[#3B1E14]">Ajustes y pago</h1>
      </div>

      {/* Notifications */}
      <div>
        <div className="flex items-center gap-1.5 mb-2.5 text-[#C8554F]">
          <Bell className="w-3.5 h-3.5" />
          <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase">
            NOTIFICACIONES
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#EFE7E4] divide-y divide-[#F5EEEC]">
          {/* Local Water Reminder via Web Notification API */}
          <div className="px-4 py-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#FEF4E1] text-[#A86408] flex items-center justify-center shrink-0">
                  <Droplets className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-extrabold text-[#3B1E14]">
                    Recordatorio de agua
                  </p>
                  <p className="text-[11.5px] text-[#7A635B] leading-[1.35] mt-0.5">
                    {notificationPermission === 'denied'
                      ? 'Permiso bloqueado en los ajustes del navegador.'
                      : `Según tu meta ${goalTitle} · cada ${notifications.hydrationIntervalMinutes} min`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={notifications.hydrationReminder}
                aria-label="Recordatorio de agua"
                onClick={onToggleHydrationReminder}
                disabled={notificationPermission === 'unsupported'}
                className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer disabled:opacity-40 ${
                  notifications.hydrationReminder ? 'bg-[#D96863]' : 'bg-[#E5DCD8]'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    notifications.hydrationReminder ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {notifications.hydrationReminder && (
              <div className="pl-12 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5">
                  {HYDRATION_INTERVAL_OPTIONS.map((mins) => {
                    const selected = notifications.hydrationIntervalMinutes === mins;
                    return (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => onChangeHydrationInterval(mins)}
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

          {toggleRows.map((row) => {
            const Icon = row.icon;
            const enabled = notifications[row.key];
            return (
              <div
                key={row.key}
                className="px-4 py-3.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14px] font-extrabold text-[#3B1E14]">
                      {row.title}
                    </p>
                    <p className="text-[11.5px] text-[#7A635B] leading-[1.35] mt-0.5">
                      {row.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  aria-label={row.title}
                  onClick={() => onToggleNotification(row.key)}
                  className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                    enabled ? 'bg-[#D96863]' : 'bg-[#E5DCD8]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      enabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Preferred Payment Method */}
      <div>
        <div className="flex items-center gap-1.5 mb-2.5 text-[#C8554F]">
          <CreditCard className="w-3.5 h-3.5" />
          <p className="text-[11px] font-extrabold tracking-[0.12em] uppercase">
            MÉTODO DE PAGO PREFERIDO
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Método de pago preferido"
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
                      <span className="px-2 py-0.5 rounded-full bg-[#FEF4E1] text-[#A86408] text-[9.5px] font-black">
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

        <p className="text-[11.5px] text-[#7A635B] mt-2.5 flex items-center gap-1.5">
          <span>
            Se aplica en tu próximo checkout: pagas {methodName} por defecto.
          </span>
        </p>
      </div>

      {/* Support links */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] divide-y divide-[#F5EEEC] overflow-hidden">
        <button
          type="button"
          onClick={onOpenWhatsapp}
          className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#FAF6F4] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[14px] font-extrabold text-[#3B1E14]">
                Escríbenos por WhatsApp
              </p>
              <p className="text-[11.5px] text-[#7A635B]">
                Consultas sobre tu pedido #KF-2411
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9A857D]" />
        </button>

        <button
          type="button"
          onClick={onOpenTerms}
          className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#FAF6F4] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#F4EAE5] text-[#6D4F43] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[14px] font-extrabold text-[#3B1E14]">
                Términos y privacidad
              </p>
              <p className="text-[11.5px] text-[#7A635B]">
                Datos, cookies y cadena de frío
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9A857D]" />
        </button>

        <PWAInstallButton variant="row" />
      </div>

      {/* Sign out / Auth CTA */}
      {isAuthenticated ? (
        <button
          type="button"
          onClick={onLogout}
          className="w-full rounded-2xl bg-white border border-[#EFE7E4] hover:bg-[#FDF0EE]/60 px-4 py-3.5 flex items-center justify-center gap-2 text-[13.5px] font-extrabold text-[#C8554F] transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Cerrar sesión</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onStartAuth}
          className="w-full rounded-2xl bg-[#D96863] hover:bg-[#CA5954] px-4 py-3.5 flex items-center justify-center gap-2 text-[13.5px] font-extrabold text-white transition-colors cursor-pointer"
        >
          <LogIn className="w-4 h-4" />
          <span>Crear cuenta / Iniciar sesión</span>
        </button>
      )}
    </div>
  );
};
