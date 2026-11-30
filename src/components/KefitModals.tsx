import React from 'react';
import {Check, MessageCircle, QrCode, ShieldCheck, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {getPaymentDisplayName} from '../logic/kefitStore';
import {PaymentMethodId} from '../types/kefit';

export type ActiveModalType = 'whatsapp' | 'terms' | 'payment' | null;

interface KefitModalsProps {
  modal: ActiveModalType;
  paymentMethod: PaymentMethodId;
  totalAmount: number;
  phone: string;
  onClose: () => void;
  onConfirmPaymentSuccess: () => void;
}

export const KefitModals: React.FC<KefitModalsProps> = ({
  modal,
  paymentMethod,
  totalAmount,
  phone,
  onClose,
  onConfirmPaymentSuccess,
}) => {
  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          key="kefit-modal-backdrop"
          role="dialog"
          aria-modal="true"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
          className="absolute inset-0 z-50 bg-[#3B1E14]/40 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            exit={{opacity: 0, scale: 0.98}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="w-full max-w-[360px] rounded-3xl bg-white border border-[#EFE7E4] p-5 shadow-[0_24px_60px_rgba(59,30,20,0.22)]"
          >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {modal === 'whatsapp' && (
              <div className="w-8 h-8 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
            )}
            {modal === 'terms' && (
              <div className="w-8 h-8 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
            )}
            {modal === 'payment' && (
              <div className="w-8 h-8 rounded-xl bg-[#FDF0EE] text-[#C8554F] flex items-center justify-center">
                <QrCode className="w-4 h-4" />
              </div>
            )}
            <h2 className="text-[16px] font-black text-[#3B1E14]">
              {modal === 'whatsapp' && 'Soporte Kefit · WhatsApp'}
              {modal === 'terms' && 'Términos y Cadena de Frío'}
              {modal === 'payment' && `Confirmar pago con ${getPaymentDisplayName(paymentMethod)}`}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="w-8 h-8 rounded-full hover:bg-[#FAF6F4] flex items-center justify-center text-[#8E7971] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {modal === 'whatsapp' && (
          <div className="space-y-3 text-[13px] text-[#6E564E] leading-[1.45]">
            <p>
              Nuestro equipo en Cusco responde en minutos de lunes a sábado (7:00 a. m. –
              7:00 p. m.) para coordinar tu entrega o cambios de ruta.
            </p>
            <div className="rounded-2xl bg-[#FAF8F7] border border-[#EFE7E4] p-3 text-[12px]">
              <p className="font-extrabold text-[#3B1E14]">Canal directo registrado</p>
              <p className="text-[#7A635B] mt-0.5 tabular-nums">
                Tu número: +51 {phone} · Pedido #KF-2411
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full h-[46px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] text-white text-[14px] font-extrabold cursor-pointer"
            >
              Entendido
            </button>
          </div>
        )}

        {modal === 'terms' && (
          <div className="space-y-3 text-[12.5px] text-[#6E564E] leading-[1.5]">
            <p>
              <strong>1. Datos y contacto:</strong> Usamos tu número celular (+51)
              únicamente para verificar tu acceso sin contraseña y coordinar entregas los
              lunes en Cusco.
            </p>
            <p>
              <strong>2. Cadena de frío 2–5 °C:</strong> Cada lote se fermenta el
              domingo y se entrega el lunes entre 8:00 y 11:00 a. m. Conservar refrigerado
              hasta 7 días.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full h-[46px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] text-white text-[14px] font-extrabold cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        )}

        {modal === 'payment' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#FAF8F7] border border-[#EFE7E4] p-4 flex flex-col items-center text-center">
              <div className="w-28 h-28 rounded-2xl bg-white border border-[#EFE7E4] flex items-center justify-center mb-3 shadow-sm">
                <QrCode className="w-20 h-20 text-[#3B1E14]" strokeWidth={1.5} />
              </div>
              <p className="text-[13.5px] font-extrabold text-[#3B1E14] tabular-nums">
                Monto total: S/ {totalAmount}
              </p>
              <p className="text-[11.5px] text-[#7A635B] mt-0.5">
                Lote #K-2412 · Entrega lunes 16 de noviembre
              </p>
            </div>

            <button
              type="button"
              onClick={onConfirmPaymentSuccess}
              className="w-full h-[48px] rounded-2xl bg-[#D96863] hover:bg-[#CA5954] text-white text-[14.5px] font-extrabold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" strokeWidth={3} />
              <span>Listo, confirmar pago</span>
            </button>
          </div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
