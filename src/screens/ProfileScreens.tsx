import React, {useState} from 'react';
import {
  Bell,
  Box,
  Check,
  ChevronRight,
  CreditCard,
  FileText,
  LogOut,
  MapPin,
  MessageCircle,
  Pencil,
  PiggyBank,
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
  GYMS,
  PAYMENT_METHODS,
} from '../data/kefitData';
import {
  calculatePackPricing,
  getFirstName,
  getInitial,
  getPaymentDisplayName,
} from '../logic/kefitStore';
import {
  AddressItem,
  AvatarColorId,
  DistrictId,
  FlavorId,
  GoalId,
  GymId,
  NotificationSettings,
  PackMix,
  PaymentMethodId,
  ScreenId,
} from '../types/kefit';

/* Screen 16: Perfil */
interface Screen16Props {
  name: string;
  phone: string;
  avatarColor: AvatarColorId;
  goal: GoalId;
  gym: GymId;
  favoriteFlavor: FlavorId;
  packMix: PackMix;
  consumedCups: boolean[];
  paymentMethod: PaymentMethodId;
  addresses: AddressItem[];
  packsReceived: number;
  onNavigate: (screen: ScreenId) => void;
}

export const Screen16Perfil: React.FC<Screen16Props> = ({
  name,
  phone,
  avatarColor,
  goal,
  gym,
  favoriteFlavor,
  packMix,
  consumedCups,
  paymentMethod,
  addresses,
  packsReceived,
  onNavigate,
}) => {
  const firstName = getFirstName(name);
  const initial = getInitial(name);
  const goalTitle = GOALS.find((g) => g.id === goal)?.title || 'Ganar músculo';
  const gymTitle = GYMS.find((g) => g.id === gym)?.title || 'Smart Fit';
  const favShort = FLAVORS[favoriteFlavor].shortName;
  const pricing = calculatePackPricing(packMix);
  const consumedCount = consumedCups.filter(Boolean).length;
  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];
  const methodName = getPaymentDisplayName(paymentMethod);

  return (
    <div className="flex-1 bg-[#FAF8F7] overflow-y-auto kefit-scroll px-5 pt-5 pb-5 space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <UserAvatar initial={initial} colorId={avatarColor} size="md" />
          <div className="min-w-0">
            <h1 className="text-[20px] font-black text-[#3B1E14] truncate leading-tight">
              Hola, {firstName}
            </h1>
            <p className="text-[12.5px] text-[#7A635B] tabular-nums">+51 {phone}</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11px] font-extrabold whitespace-nowrap shrink-0">
          Miembro · Nov 2026
        </span>
      </div>

      {/* 3 preference pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="px-3 py-1 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11.5px] font-extrabold">
          {goalTitle}
        </span>
        <span className="px-3 py-1 rounded-full bg-white border border-[#EBE2DE] text-[#6E564E] text-[11.5px] font-bold">
          {gymTitle}
        </span>
        <span className="px-3 py-1 rounded-full bg-[#FEF4E1] text-[#A86408] text-[11.5px] font-extrabold">
          Fav: {favShort}
        </span>
      </div>

      {/* Active Pack Card */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[15px] font-black text-[#3B1E14]">
              Pack de Recuperación Semanal
            </p>
            <p className="text-[12px] text-[#7A635B] mt-0.5 tabular-nums">
              {packMix.cacao} × Cacao · {packMix.mango} × Mango · delivery gratis
            </p>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#FDF0EE] text-[#C8554F] text-[11px] font-extrabold shrink-0">
            Activa
          </span>
        </div>

        <div className="rounded-2xl bg-[#FDF0EE] px-3.5 py-2.5 flex items-center gap-2.5 text-[12px] font-extrabold text-[#3B1E14]">
          <Truck className="w-4 h-4 text-[#C8554F] shrink-0" />
          <span>Próxima entrega: lunes 16 de noviembre · 8:00 – 11:00 a. m.</span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('19')}
          className="w-full pt-2 border-t border-[#F5EEEC] flex items-center justify-between gap-3 text-left cursor-pointer group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <PaymentBadge method={paymentMethod} size="sm" />
            <div className="min-w-0">
              <p className="text-[13.5px] font-extrabold text-[#3B1E14]">
                Pagas con {methodName}
              </p>
              <p className="text-[11.5px] text-[#7A635B] truncate">
                Método predeterminado · tócalo para cambiarlo
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9A857D] group-hover:translate-x-0.5 transition-transform shrink-0" />
        </button>
      </div>

      {/* 3 Stat Tiles */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl bg-white border border-[#EFE7E4] p-3 text-center">
          <div className="w-8 h-8 rounded-full bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center mx-auto mb-1.5">
            <Box className="w-4 h-4" />
          </div>
          <p className="text-[18px] font-black text-[#3B1E14] tabular-nums leading-tight">
            {packsReceived}
          </p>
          <p className="text-[11px] text-[#7A635B] mt-0.5">Pack recibido</p>
        </div>

        <div className="rounded-2xl bg-white border border-[#EFE7E4] p-3 text-center">
          <div className="w-8 h-8 rounded-full bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center mx-auto mb-1.5">
            <Check className="w-4 h-4" />
          </div>
          <p className="text-[18px] font-black text-[#3B1E14] tabular-nums leading-tight">
            {consumedCount}/6
          </p>
          <p className="text-[11px] text-[#7A635B] mt-0.5">Vasitos</p>
        </div>

        <div className="rounded-2xl bg-white border border-[#EFE7E4] p-3 text-center">
          <div className="w-8 h-8 rounded-full bg-[#FEF4E1] text-[#A86408] flex items-center justify-center mx-auto mb-1.5">
            <PiggyBank className="w-4 h-4" />
          </div>
          <p className="text-[18px] font-black text-[#3B1E14] tabular-nums leading-tight">
            S/ {pricing.savings}
          </p>
          <p className="text-[11px] text-[#7A635B] mt-0.5">Ahorro semanal</p>
        </div>
      </div>

      {/* Default Address Card */}
      {defaultAddr && (
        <button
          type="button"
          onClick={() => onNavigate('18')}
          className="w-full text-left rounded-2xl bg-white border border-[#EFE7E4] px-4 py-3 flex items-center justify-between gap-2 hover:border-[#DFCECA] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#FEF4E1] text-[#A86408] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[13.5px] font-extrabold text-[#3B1E14]">
                {defaultAddr.label} · {defaultAddr.district}
              </p>
              <p className="text-[11.5px] text-[#7A635B] truncate">
                {defaultAddr.street} · {defaultAddr.reference}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full border border-[#EBE2DE] text-[#6E564E] text-[10.5px] font-extrabold whitespace-nowrap shrink-0">
            Lunes a. m.
          </span>
        </button>
      )}

      {/* Menu Links */}
      <div className="rounded-3xl bg-white border border-[#EFE7E4] divide-y divide-[#F5EEEC] overflow-hidden">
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
              <p className="text-[14px] font-extrabold text-[#3B1E14]">Editar perfil</p>
              <p className="text-[11.5px] text-[#7A635B]">
                Nombre, color y preferencias
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9A857D]" />
        </button>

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
                Casa, gimnasio o una nueva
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
                Notificaciones y método preferido
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9A857D]" />
        </button>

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
                Coach de Salud e hidratación
              </p>
              <p className="text-[11.5px] text-[#7A635B]">
                Metas de agua, consejos y chat
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#9A857D]" />
        </button>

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
interface Screen19Props {
  notifications: NotificationSettings;
  paymentMethod: PaymentMethodId;
  onToggleNotification: (key: keyof NotificationSettings) => void;
  onSelectPayment: (method: PaymentMethodId) => void;
  onBack: () => void;
  onOpenWhatsapp: () => void;
  onOpenTerms: () => void;
  onLogout: () => void;
}

export const Screen19AjustesPago: React.FC<Screen19Props> = ({
  notifications,
  paymentMethod,
  onToggleNotification,
  onSelectPayment,
  onBack,
  onOpenWhatsapp,
  onOpenTerms,
  onLogout,
}) => {
  const methodName = getPaymentDisplayName(paymentMethod);

  const toggleRows: Array<{
    key: keyof NotificationSettings;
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

      {/* Sign out */}
      <button
        type="button"
        onClick={onLogout}
        className="w-full rounded-2xl bg-white border border-[#EFE7E4] hover:bg-[#FDF0EE]/60 px-4 py-3.5 flex items-center justify-center gap-2 text-[13.5px] font-extrabold text-[#C8554F] transition-colors cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        <span>Cerrar sesión</span>
      </button>
    </div>
  );
};
