import React from 'react';
import {
  ArrowLeft,
  Box,
  Home,
  IceCreamBowl,
  Truck,
  User,
} from 'lucide-react';
import {ScreenId} from '../types/kefit';

interface BackButtonProps {
  onClick: () => void;
  label?: string;
  variant?: 'blush' | 'glass';
}

export const BackButton: React.FC<BackButtonProps> = ({
  onClick,
  label = 'Volver',
  variant = 'blush',
}) => {
  const styleClass =
    variant === 'glass'
      ? 'bg-white/15 text-white hover:bg-white/25'
      : 'bg-[#FDF0EE] text-[#C8554F] hover:bg-[#FBE2DF]';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96863] ${styleClass}`}
    >
      <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={2.25} />
    </button>
  );
};

interface StepProgressBarProps {
  step: number;
  total?: number;
}

export const StepProgressBar: React.FC<StepProgressBarProps> = ({step, total = 5}) => {
  const pct = Math.min(100, Math.max(0, (step / total) * 100));
  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 h-1.5 rounded-full bg-[#F5E7E4] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#D96863] transition-all duration-300"
          style={{width: `${pct}%`}}
        />
      </div>
      <span className="text-[12px] font-bold text-[#9A857D] tabular-nums whitespace-nowrap shrink-0">
        {step} de {total}
      </span>
    </div>
  );
};

interface BottomTabBarProps {
  activeScreen: ScreenId;
  packCount: number;
  onNavigate: (screen: ScreenId) => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeScreen,
  packCount,
  onNavigate,
}) => {
  const tabs: Array<{
    id: ScreenId;
    label: string;
    icon: React.ComponentType<{className?: string; strokeWidth?: number}>;
    badge?: number;
  }> = [
    {id: '10', label: 'Inicio', icon: Home},
    {id: '11', label: 'Sabores', icon: IceCreamBowl},
    {id: '13', label: 'Pack', icon: Box, badge: packCount},
    {id: '15', label: 'Pedido', icon: Truck},
    {id: '16', label: 'Perfil', icon: User},
  ];

  return (
    <nav
      aria-label="Navegación principal"
      className="bg-white border-t border-[#F1E8E4] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-5 items-center shrink-0"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeScreen === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className="flex flex-col items-center justify-center py-0.5 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#D96863] rounded-xl"
          >
            <div
              className={`relative px-3.5 py-1 rounded-full ${
                isActive
                  ? 'bg-[#FDF0EE] text-[#C8554F]'
                  : 'text-[#8F7A72] group-hover:text-[#3B1E14]'
              }`}
            >
              <Icon className="w-[19px] h-[19px]" strokeWidth={isActive ? 2.3 : 1.85} />
              {typeof tab.badge === 'number' && tab.badge > 0 && (
                <span className="absolute -top-0.5 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#D96863] text-white text-[9px] font-extrabold flex items-center justify-center tabular-nums">
                  {tab.badge}
                </span>
              )}
            </div>
            <span
              className={`text-[10.5px] mt-0.5 whitespace-nowrap ${
                isActive ? 'font-extrabold text-[#C8554F]' : 'font-semibold text-[#8F7A72]'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
