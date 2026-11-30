import React, {useEffect, useMemo, useState} from 'react';
import {MotionConfig, motion} from 'motion/react';
import {ActiveModalType, KefitModals} from './components/KefitModals';
import {OfflineIndicator} from './components/PWAInstallBanner';
import {BottomTabBar} from './components/ScreenChrome';
import {INITIAL_STATE, SCREEN_META} from './data/kefitData';
import {
  calculatePackPricing,
  getLocalDateKey,
  getRecommendedMix,
  parseKefitState,
  syncDailyWaterState,
  updatePackFlavorCount,
  updateWaterGlasses,
} from './logic/kefitStore';
import {Screen20SaludCoach} from './screens/HealthCoachScreen';
import {
  Screen10Inicio,
  Screen11Sabores,
  Screen12FichaProducto,
  Screen13PackSemanal,
  Screen14Checkout,
  Screen15Pedido,
} from './screens/MainAppScreens';
import {
  Screen01Bienvenida,
  Screen02CrearCuenta,
  Screen03CodigoOtp,
} from './screens/OnboardingAuthScreens';
import {
  Screen04CreaUsuario,
  Screen05TuObjetivo,
  Screen06TuGimnasio,
  Screen07SaborInicial,
  Screen08DireccionEntrega,
  Screen09TodoListo,
} from './screens/OnboardingWizardScreens';
import {
  Screen16Perfil,
  Screen17EditarPerfil,
  Screen18Direcciones,
  Screen19AjustesPago,
} from './screens/ProfileScreens';
import {
  AddressItem,
  ChatMessage,
  DistrictId,
  FlavorId,
  KefitAppState,
  NotificationSettings,
  ScreenId,
} from './types/kefit';

const STORAGE_KEY = 'kefit_app_state_v1';
const TAB_BAR_SCREENS = new Set<ScreenId>(['10', '11', '13', '15', '16']);

function resolveInitialState(): KefitAppState {
  const todayKey = getLocalDateKey();
  if (typeof window === 'undefined') {
    return {...INITIAL_STATE, waterDate: todayKey};
  }

  let saved = INITIAL_STATE;
  try {
    saved = parseKefitState(window.localStorage.getItem(STORAGE_KEY), INITIAL_STATE);
  } catch {
    saved = INITIAL_STATE;
  }

  const syncedWater = syncDailyWaterState(
    saved.waterGlasses ?? INITIAL_STATE.waterGlasses,
    saved.waterDate ?? '',
    todayKey,
  );
  const hydratedSaved: KefitAppState = {
    ...saved,
    waterGlasses: syncedWater.waterGlasses,
    waterDate: syncedWater.waterDate,
    chatHistory: Array.isArray(saved.chatHistory) ? saved.chatHistory : [],
  };

  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return {...hydratedSaved, hasOnboarded: true, screen: '10'};
  }
  const screenParam = params.get('screen') as ScreenId | null;
  if (screenParam && SCREEN_META.some((m) => m.id === screenParam)) {
    return {...hydratedSaved, screen: screenParam};
  }
  return hydratedSaved;
}

export default function App() {
  const [state, setState] = useState<KefitAppState>(resolveInitialState);
  const [modal, setModal] = useState<ActiveModalType>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [state]);

  const pricing = useMemo(
    () => calculatePackPricing(state.packMix),
    [state.packMix],
  );

  const navigate = (nextScreen: ScreenId) => {
    setState((prev) => ({
      ...prev,
      previousScreen: prev.screen,
      screen: nextScreen,
    }));
  };

  const handleSelectProduct = (flavorId: FlavorId) => {
    setState((prev) => ({
      ...prev,
      previousScreen: prev.screen,
      selectedProductId: flavorId,
      screen: '12',
    }));
  };

  const handleUpdateMix = (flavor: FlavorId, delta: number) => {
    setState((prev) => ({
      ...prev,
      packMix: updatePackFlavorCount(prev.packMix, flavor, delta),
    }));
  };

  const handleToggleCup = (index: number) => {
    setState((prev) => {
      const next = [...prev.consumedCups];
      next[index] = !next[index];
      return {...prev, consumedCups: next};
    });
  };

  const handleUpdateWater = (delta: number) => {
    const todayKey = getLocalDateKey();
    setState((prev) => {
      const synced = syncDailyWaterState(prev.waterGlasses, prev.waterDate, todayKey);
      return {
        ...prev,
        waterGlasses: updateWaterGlasses(synced.waterGlasses, delta),
        waterDate: todayKey,
      };
    });
  };

  const handleAppendChatMessages = (newMessages: ChatMessage[]) => {
    setState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, ...newMessages].slice(-30),
    }));
  };

  const handleClearChat = () => {
    setState((prev) => ({
      ...prev,
      chatHistory: [],
    }));
  };

  const handleUpdateDefaultAddressFields = (patch: {
    street?: string;
    district?: DistrictId;
    reference?: string;
  }) => {
    setState((prev) => {
      const nextAddresses = prev.addresses.map((addr) =>
        addr.isDefault ? {...addr, ...patch} : addr,
      );
      return {...prev, addresses: nextAddresses};
    });
  };

  const handleSetDefaultAddress = (id: string) => {
    setState((prev) => ({
      ...prev,
      addresses: prev.addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      })),
    }));
  };

  const handleAddAddress = (addr: Omit<AddressItem, 'id' | 'isDefault'>) => {
    const newId = `addr-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      addresses: [
        ...prev.addresses.map((a) => ({...a, isDefault: false})),
        {...addr, id: newId, isDefault: true},
      ],
    }));
  };

  const handleToggleNotification = (key: keyof NotificationSettings) => {
    setState((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: !prev.notifications[key],
      },
    }));
  };

  const handleConfirmPayment = () => {
    setModal(null);
    setState((prev) => ({
      ...prev,
      lastOrderConfirmed: true,
      packsReceived: prev.lastOrderConfirmed
        ? prev.packsReceived
        : prev.packsReceived + 1,
      previousScreen: '14',
      screen: '15',
    }));
  };

  const handleLogout = () => {
    setModal(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setState({...INITIAL_STATE, hasOnboarded: false, screen: '01'});
  };

  const defaultAddress =
    state.addresses.find((a) => a.isDefault) || state.addresses[0];

  const renderScreen = () => {
    switch (state.screen) {
      case '01':
        return (
          <Screen01Bienvenida
            onStartSignup={() =>
              setState((prev) => ({
                ...prev,
                authMode: 'signup',
                previousScreen: '01',
                screen: '02',
              }))
            }
            onStartLogin={() =>
              setState((prev) => ({
                ...prev,
                authMode: 'login',
                previousScreen: '01',
                screen: '02',
              }))
            }
            onOpenTerms={() => setModal('terms')}
          />
        );

      case '02':
        return (
          <Screen02CrearCuenta
            authMode={state.authMode}
            phone={state.phone}
            acceptedTerms={state.acceptedTerms}
            onChangePhone={(phone) => setState((prev) => ({...prev, phone}))}
            onToggleTerms={() =>
              setState((prev) => ({...prev, acceptedTerms: !prev.acceptedTerms}))
            }
            onBack={() => navigate('01')}
            onSubmit={() => navigate('03')}
          />
        );

      case '03':
        return (
          <Screen03CodigoOtp
            phone={state.phone}
            otp={state.otp}
            onChangeOtp={(otp) => setState((prev) => ({...prev, otp}))}
            onBack={() => navigate('02')}
            onVerify={() => {
              if (state.authMode === 'login') {
                setState((prev) => ({
                  ...prev,
                  hasOnboarded: true,
                  previousScreen: '03',
                  screen: '10',
                }));
              } else {
                navigate('04');
              }
            }}
            onOpenWhatsapp={() => setModal('whatsapp')}
          />
        );

      case '04':
        return (
          <Screen04CreaUsuario
            name={state.name}
            avatarColor={state.avatarColor}
            onChangeName={(name) => setState((prev) => ({...prev, name}))}
            onChangeColor={(avatarColor) =>
              setState((prev) => ({...prev, avatarColor}))
            }
            onBack={() => navigate('03')}
            onContinue={() => navigate('05')}
          />
        );

      case '05':
        return (
          <Screen05TuObjetivo
            goal={state.goal}
            onSelectGoal={(goal) => setState((prev) => ({...prev, goal}))}
            onBack={() => navigate('04')}
            onContinue={() => navigate('06')}
          />
        );

      case '06':
        return (
          <Screen06TuGimnasio
            gym={state.gym}
            onSelectGym={(gym) => setState((prev) => ({...prev, gym}))}
            onBack={() => navigate('05')}
            onContinue={() => navigate('07')}
          />
        );

      case '07':
        return (
          <Screen07SaborInicial
            favoriteFlavor={state.favoriteFlavor}
            onSelectFlavor={(favoriteFlavor) =>
              setState((prev) => ({
                ...prev,
                favoriteFlavor,
                packMix: getRecommendedMix(favoriteFlavor),
              }))
            }
            onBack={() => navigate('06')}
            onContinue={() => navigate('08')}
          />
        );

      case '08':
        return (
          <Screen08DireccionEntrega
            street={defaultAddress.street}
            district={defaultAddress.district}
            reference={defaultAddress.reference}
            onUpdateAddress={handleUpdateDefaultAddressFields}
            onBack={() => navigate('07')}
            onContinue={() => navigate('09')}
          />
        );

      case '09':
        return (
          <Screen09TodoListo
            name={state.name}
            goal={state.goal}
            gym={state.gym}
            favoriteFlavor={state.favoriteFlavor}
            district={defaultAddress.district}
            onFinishOnboarding={() =>
              setState((prev) => ({
                ...prev,
                hasOnboarded: true,
                showWelcomeToast: true,
                previousScreen: '09',
                screen: '10',
              }))
            }
          />
        );

      case '10':
        return (
          <Screen10Inicio
            name={state.name}
            avatarColor={state.avatarColor}
            goal={state.goal}
            waterGlasses={state.waterGlasses}
            consumedCups={state.consumedCups}
            showWelcomeToast={state.showWelcomeToast}
            onDismissWelcomeToast={() =>
              setState((prev) => ({...prev, showWelcomeToast: false}))
            }
            onToggleCup={handleToggleCup}
            onUpdateWater={handleUpdateWater}
            onSelectProduct={handleSelectProduct}
            onNavigate={navigate}
          />
        );

      case '11':
        return (
          <Screen11Sabores
            packMix={state.packMix}
            onUpdateMix={handleUpdateMix}
            onSelectProduct={handleSelectProduct}
            onGoPack={() => navigate('13')}
          />
        );

      case '12':
        return (
          <Screen12FichaProducto
            flavorId={state.selectedProductId}
            packMix={state.packMix}
            onAddFlavor={(flavor) => handleUpdateMix(flavor, 1)}
            onBack={() =>
              navigate(
                state.previousScreen === '10' || state.previousScreen === '11'
                  ? state.previousScreen
                  : '11',
              )
            }
            onGoPack={() => navigate('13')}
          />
        );

      case '13':
        return (
          <Screen13PackSemanal
            packMix={state.packMix}
            onUpdateMix={handleUpdateMix}
            onGoCheckout={() => navigate('14')}
          />
        );

      case '14':
        return (
          <Screen14Checkout
            packMix={state.packMix}
            paymentMethod={state.paymentMethod}
            onSelectPayment={(paymentMethod) =>
              setState((prev) => ({...prev, paymentMethod}))
            }
            onBack={() =>
              navigate(
                state.previousScreen === '10' || state.previousScreen === '13'
                  ? state.previousScreen
                  : '13',
              )
            }
            onConfirmPay={() => setModal('payment')}
          />
        );

      case '15':
        return (
          <Screen15Pedido
            packMix={state.packMix}
            lastOrderConfirmed={state.lastOrderConfirmed}
            onBackToStore={() => navigate('10')}
            onOpenWhatsapp={() => setModal('whatsapp')}
          />
        );

      case '16':
        return (
          <Screen16Perfil
            name={state.name}
            phone={state.phone}
            avatarColor={state.avatarColor}
            goal={state.goal}
            gym={state.gym}
            favoriteFlavor={state.favoriteFlavor}
            packMix={state.packMix}
            consumedCups={state.consumedCups}
            paymentMethod={state.paymentMethod}
            addresses={state.addresses}
            packsReceived={state.packsReceived}
            onNavigate={navigate}
          />
        );

      case '17':
        return (
          <Screen17EditarPerfil
            name={state.name}
            phone={state.phone}
            avatarColor={state.avatarColor}
            goal={state.goal}
            favoriteFlavor={state.favoriteFlavor}
            onSave={(patch) =>
              setState((prev) => ({
                ...prev,
                ...patch,
                previousScreen: '17',
                screen: '16',
              }))
            }
            onBack={() => navigate('16')}
            onOpenWhatsapp={() => setModal('whatsapp')}
          />
        );

      case '18':
        return (
          <Screen18Direcciones
            addresses={state.addresses}
            onSetDefaultAddress={handleSetDefaultAddress}
            onAddAddress={handleAddAddress}
            onBack={() => navigate('16')}
          />
        );

      case '19':
        return (
          <Screen19AjustesPago
            notifications={state.notifications}
            paymentMethod={state.paymentMethod}
            onToggleNotification={handleToggleNotification}
            onSelectPayment={(paymentMethod) =>
              setState((prev) => ({...prev, paymentMethod}))
            }
            onBack={() => navigate('16')}
            onOpenWhatsapp={() => setModal('whatsapp')}
            onOpenTerms={() => setModal('terms')}
            onLogout={handleLogout}
          />
        );

      case '20':
        return (
          <Screen20SaludCoach
            name={state.name}
            goal={state.goal}
            gym={state.gym}
            favoriteFlavor={state.favoriteFlavor}
            waterGlasses={state.waterGlasses}
            consumedCups={state.consumedCups}
            chatHistory={state.chatHistory}
            onUpdateWater={handleUpdateWater}
            onAppendMessages={handleAppendChatMessages}
            onClearChat={handleClearChat}
            onBack={() =>
              navigate(state.previousScreen === '16' ? '16' : '10')
            }
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] w-full bg-[#FAF6F3] sm:flex sm:items-center sm:justify-center sm:p-4">
        <main
          data-testid="kefit-app-shell"
          data-screen={state.screen}
          className="relative w-full h-[100dvh] sm:max-w-[430px] sm:h-[min(860px,calc(100dvh-2rem))] bg-white sm:rounded-[32px] sm:border sm:border-[#EADFD9] sm:shadow-[0_24px_70px_rgba(59,30,20,0.12)] overflow-hidden flex flex-col"
        >
          <OfflineIndicator />

          <motion.div
            key={state.screen}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="flex-1 flex flex-col min-h-0 overflow-hidden"
          >
            {renderScreen()}
          </motion.div>

          {TAB_BAR_SCREENS.has(state.screen) && (
            <BottomTabBar
              activeScreen={state.screen}
              packCount={pricing.totalCups}
              onNavigate={navigate}
            />
          )}

          <KefitModals
            modal={modal}
            paymentMethod={state.paymentMethod}
            totalAmount={pricing.finalTotal}
            phone={state.phone}
            onClose={() => setModal(null)}
            onConfirmPaymentSuccess={handleConfirmPayment}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
