import React, {useState} from 'react';
import {Download, Smartphone, WifiOff, X} from 'lucide-react';
import {useOnlineStatus, usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'row' | 'compact';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'row',
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handlePress = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      {variant === 'compact' ? (
        <button
          type="button"
          onClick={handlePress}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FDF0EE] hover:bg-[#FBE2DF] text-[#C8554F] text-[11.5px] font-extrabold transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Instalar app</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handlePress}
          className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#FAF6F4] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[14px] font-extrabold text-[#3B1E14]">
                Instalar app en tu celular
              </p>
              <p className="text-[11.5px] text-[#7A635B]">
                {isInstallable
                  ? 'Acceso directo en pantalla de inicio'
                  : 'Agrégala como aplicación en Android o iOS'}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#D96863] text-white text-[11px] font-extrabold shrink-0">
            Instalar
          </span>
        </button>
      )}

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#3B1E14]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
        >
          <div className="w-full max-w-[360px] rounded-3xl bg-white border border-[#EFE7E4] p-5 shadow-[0_24px_60px_rgba(59,30,20,0.22)]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[16px] font-black text-[#3B1E14]">
                {isIOS ? 'Instalar en iPhone / iPad' : 'Instalar en Android'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Cerrar instrucciones"
                className="w-8 h-8 rounded-full hover:bg-[#FAF6F4] flex items-center justify-center text-[#8E7971] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {isIOS ? (
              <p className="text-[13px] text-[#6E564E] leading-[1.5]">
                1. Toca el botón <strong>Compartir</strong> en la barra de Safari.
                <br />
                2. Desliza y toca <strong>Agregar a inicio</strong>.
              </p>
            ) : (
              <p className="text-[13px] text-[#6E564E] leading-[1.5]">
                1. Abre el menú <strong>⋮</strong> de Chrome en la esquina superior.
                <br />
                2. Toca <strong>Instalar aplicación</strong> o{' '}
                <strong>Agregar a la pantalla principal</strong>.
              </p>
            )}
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-4 w-full h-[46px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] text-white text-[14px] font-extrabold cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="bg-[#FEF4E1] border-b border-[#F3D9A6] px-4 py-1.5 flex items-center justify-center gap-2 text-[11.5px] font-extrabold text-[#9A600D] shrink-0"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Sin conexión · Mostrando datos guardados</span>
    </div>
  );
};
