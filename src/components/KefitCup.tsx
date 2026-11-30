import React from 'react';
import {CreditCard} from 'lucide-react';
import {AVATAR_COLORS} from '../data/kefitData';
import {AvatarColorId, FlavorId, PaymentMethodId} from '../types/kefit';

interface KefitCupProps {
  variant: FlavorId;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

const SIZE_MAP: Record<NonNullable<KefitCupProps['size']>, {w: number; h: number}> = {
  xs: {w: 32, h: 42},
  sm: {w: 50, h: 66},
  md: {w: 68, h: 88},
  lg: {w: 84, h: 108},
  xl: {w: 108, h: 138},
};

export const KefitCup: React.FC<KefitCupProps> = ({
  variant,
  className = '',
  size = 'md',
}) => {
  const {w, h} = SIZE_MAP[size];
  const bodyColor = variant === 'cacao' ? '#4D2B1D' : '#F49422';
  const bodyShade = variant === 'cacao' ? '#402216' : '#E38315';
  const dotAccent = variant === 'cacao' ? '#D96863' : '#D96863';

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 88 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle drop shadow */}
      <ellipse cx="44" cy="106" rx="22" ry="4" fill="#3B1E14" fillOpacity="0.08" />

      {/* Cup tapered body */}
      <path
        d="M15 26H73L66.8 94.5C66.2 100.8 61 105.5 54.6 105.5H33.4C27 105.5 21.8 100.8 21.2 94.5L15 26Z"
        fill={bodyColor}
      />
      {/* Subtle inner right shading */}
      <path
        d="M57 26H73L66.8 94.5C66.2 100.8 61 105.5 54.6 105.5H50C56.4 105.5 60 100.8 60.6 94.5L64.5 26H57Z"
        fill={bodyShade}
        fillOpacity="0.45"
      />

      {/* Top rim / lid base */}
      <rect x="11" y="15.5" width="66" height="12.5" rx="6.25" fill="#FBF7F2" />
      <rect x="11" y="22.5" width="66" height="5.5" rx="2.75" fill="#EFE7DF" fillOpacity="0.7" />

      {/* Lid cap knob */}
      <rect x="29" y="10" width="30" height="6" rx="3" fill="#EFE7DF" />

      {/* White label card */}
      <rect x="20" y="45" width="48" height="26" rx="7" fill="#FFFFFF" />

      {/* Wordmark kefit. */}
      <text
        x="42"
        y="62.5"
        textAnchor="middle"
        fill="#2C140C"
        fontSize="14.5"
        fontWeight="900"
        fontFamily="Nunito, sans-serif"
        letterSpacing="-0.4"
      >
        kefit
      </text>
      <circle cx="60.5" cy="60.8" r="2.2" fill={dotAccent} />

      {/* Three cream dots beneath label */}
      <circle cx="33" cy="83.5" r="2.1" fill="#FBF7F2" fillOpacity="0.92" />
      <circle cx="44" cy="85.2" r="2.8" fill="#FBF7F2" fillOpacity="0.95" />
      <circle cx="55" cy="83.5" r="2.1" fill="#FBF7F2" fillOpacity="0.92" />
    </svg>
  );
};

interface PaymentBadgeProps {
  method: PaymentMethodId;
  size?: 'sm' | 'md';
}

export const PaymentBadge: React.FC<PaymentBadgeProps> = ({method, size = 'md'}) => {
  const dim = size === 'sm' ? 'w-9 h-9 rounded-xl text-[10px]' : 'w-11 h-11 rounded-2xl text-[11px]';

  if (method === 'yape') {
    return (
      <div
        className={`${dim} bg-[#742384] text-white font-extrabold flex items-center justify-center shrink-0 tracking-tight`}
      >
        yape
      </div>
    );
  }
  if (method === 'plin') {
    return (
      <div
        className={`${dim} bg-[#009BA8] text-white font-extrabold flex items-center justify-center shrink-0 tracking-tight`}
      >
        plin
      </div>
    );
  }
  return (
    <div
      className={`${dim} bg-[#4D2B1D] text-white flex items-center justify-center shrink-0`}
    >
      <CreditCard className="w-5 h-5" />
    </div>
  );
};

interface UserAvatarProps {
  initial: string;
  colorId: AvatarColorId;
  size?: 'sm' | 'md' | 'lg';
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  initial,
  colorId,
  size = 'md',
}) => {
  const palette = AVATAR_COLORS.find((c) => c.id === colorId) || AVATAR_COLORS[0];
  const sizeClass =
    size === 'sm'
      ? 'w-9 h-9 text-sm'
      : size === 'lg'
        ? 'w-14 h-14 text-2xl'
        : 'w-11 h-11 text-lg';

  return (
    <div
      className={`${sizeClass} rounded-full font-extrabold flex items-center justify-center shrink-0 select-none`}
      style={{backgroundColor: palette.bg, color: palette.text}}
    >
      {initial}
    </div>
  );
};
