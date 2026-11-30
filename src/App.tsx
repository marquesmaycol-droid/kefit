import React, {useEffect, useMemo, useState} from 'react';
import {MotionConfig, motion} from 'motion/react';
import {ActiveModalType, KefitModals} from './components/KefitModals';
import {OfflineIndicator} from './components/PWAInstallBanner';
import {BottomTabBar} from './components/ScreenChrome';
import {INITIAL_STATE, SCREEN_META} from './data/kefitData';
import {
  buildWaterNotificationContent,
  calculatePackPricing,
  canAccessCheckout,
  getLocalDateKey,
  getRecommendedMix,
  parseKefitState,
  resolvePostOnboardingScreen,
  resolvePostOtpScreen,
  shouldSendHydrationNotification,
  syncDailyWaterState,
  updatePackFlavorCount,
  updateWaterGlasses,
} from './logic/kefitStore';
import {
  dispatchLocalWebNotification,
  getWebNotificationPermission,
  isWebNotificationSupported,
  requestWebNotificationPermission,
  WebNotificationPermissionState,
} from './logic/webNotifications';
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
  HydrationIntervalMinutes,
  KefitAppState,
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
    isAuthenticated: Boolean(saved.isAuthenticated),
    pendingCheckoutAuth: Boolean(saved.pendingCheckoutAuth),
    waterGlasses: syncedWater.waterGlasses,
    waterDate: syncedWater.waterDate,
    chatHistory: Array.isArray(saved.chatHistory) ? saved.chatHistory : [],
  };
  if (!hydratedSaved.isAuthenticated && hydratedSaved.screen === '14') {
    hydratedSaved.screen = '13';
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return {...hydratedSaved, hasOnboarded: true, screen: '10'};
  }
  const screenParam = params.get('screen') as ScreenId | null;
  if (screenParam && SCREEN_META.some((m) => m.id === screenParam)) {
    if (screenParam === '14' && !hydratedSaved.isAuthenticated) {
      return {...hydratedSaved, pendingCheckoutAuth: true, screen: '01'};
    }
    return {...hydratedSaved, screen: screenParam};
  }
  return hydratedSaved;
}

export default function App() {
  const [state, setState] = useState<KefitAppState>(resolveInitialState);
  const [modal, setModal] = useState<ActiveModalType>(null);
  const [notificationPermission, setNotificationPermission] =
    useState<WebNotificationPermissionState>(() => getWebNotificationPermission());
  const [notificationFeedback, setNotificationFeedback] = useState<string | null>(
    null,
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [state]);

  // Periodic local Web Notification scheduler for goal-based water reminders
  useEffect(() => {
    if (!state.notifications.hydrationReminder) return;

    const checkAndNotify = () => {
      const permission = getWebNotificationPermission();
      setNotificationPermission(permission);
      const nowMs = Date.now();
      const isDue = shouldSendHydrationNotification({
        enabled: state.notifications.hydrationReminder,
        permission,
        waterGlasses: state.waterGlasses,
        goal: state.goal,
        intervalMinutes: state.notifications.hydrationIntervalMinutes,
        lastNotifiedAt: state.notifications.lastHydrationNotifiedAt,
        nowMs,
      });

      if (!isDue) return;

      const content = buildWaterNotificationContent({
        name: state.name,
        goal: state.goal,
        waterGlasses: state.waterGlasses,
      });

      void dispatchLocalWebNotification({
        ...content,
        onClick: () => {
          setState((prev) => ({
            ...prev,
            previousScreen: prev.screen,
            screen: '20',
          }));
        },
      }).then((res) => {
        if (res.sent) {
          setState((prev) => ({
            ...prev,
            notifications: {
              ...prev.notifications,
              lastHydrationNotifiedAt: nowMs,
            },
          }));
        }
      });
    };

    const timer = window.setInterval(checkAndNotify, 30_000);
    return () => window.clearInterval(timer);
  }, [
    state.goal,
    state.name,
    state.notifications.hydrationIntervalMinutes,
    state.notifications.hydrationReminder,
    state.notifications.lastHydrationNotifiedAt,
    state.waterGlasses,
  ]);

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

  const startAuthFlow = (options?: {
    pendingCheckout?: boolean;
    mode?: 'signup' | 'login';
  }) => {
    setState((prev) => ({
      ...prev,
      pendingCheckoutAuth: Boolean(options?.pendingCheckout),
      authMode: options?.mode ?? prev.authMode,
      previousScreen: prev.screen,
      screen: options?.mode ? '02' : '01',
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

  const handleToggleNotification = (
    key: 'mondayReminder' | 'freshnessAlert' | 'whatsappPromos',
  ) => {
    setState((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: !prev.notifications[key],
      },
    }));
  };

  const handleToggleHydrationReminder = async () => {
    setNotificationFeedback(null);
    if (state.notifications.hydrationReminder) {
      setState((prev) => ({
        ...prev,
        notifications: {
          ...prev.notifications,
          hydrationReminder: false,
        },
      }));
      setNotificationFeedback('Recordatorios de agua desactivados.');
      return;
    }

    if (!isWebNotificationSupported()) {
      setNotificationPermission('unsupported');
      setNotificationFeedback(
        'Este navegador no soporta notificaciones locales (Web Notification API).',
      );
      return;
    }

    const permission = await requestWebNotificationPermission();
    setNotificationPermission(permission);

    if (permission !== 'granted') {
      setState((prev) => ({
        ...prev,
        notifications: {
          ...prev.notifications,
          hydrationReminder: false,
        },
      }));
      setNotificationFeedback(
        'Activa los permisos de notificación en tu navegador para recibir recordatorios de agua.',
      );
      return;
    }

    const nowMs = Date.now();
    const content = buildWaterNotificationContent({
      name: state.name,
      goal: state.goal,
      waterGlasses: state.waterGlasses,
    });
    const dispatched = await dispatchLocalWebNotification({
      ...content,
      onClick: () => navigate('20'),
    });

    setState((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        hydrationReminder: true,
        ...(dispatched.sent ? {lastHydrationNotifiedAt: nowMs} : {}),
      },
    }));

    setNotificationFeedback(
      dispatched.sent
        ? `Activado cada ${state.notifications.hydrationIntervalMinutes} min · primer aviso enviado.`
        : `Recordatorios activados cada ${state.notifications.hydrationIntervalMinutes} min.`,
    );
  };

  const handleChangeHydrationInterval = (minutes: HydrationIntervalMinutes) => {
    setState((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        hydrationIntervalMinutes: minutes,
      },
    }));
    setNotificationFeedback(`Frecuencia actualizada: cada ${minutes} min.`);
  };

  const handleSendTestWaterNotification = async () => {
    setNotificationFeedback(null);
    if (!isWebNotificationSupported()) {
      setNotificationPermission('unsupported');
      setNotificationFeedback(
        'Este navegador no soporta notificaciones locales (Web Notification API).',
      );
      return;
    }

    const permission = await requestWebNotificationPermission();
    setNotificationPermission(permission);

    if (permission !== 'granted') {
      setNotificationFeedback(
        'Permiso denegado: habilita las notificaciones del sitio para probar el aviso.',
      );
      return;
    }

    const content = buildWaterNotificationContent({
      name: state.name,
      goal: state.goal,
      waterGlasses: state.waterGlasses,
    });

    const result = await dispatchLocalWebNotification({
      ...content,
      onClick: () => navigate('20'),
    });

    if (result.sent) {
      setState((prev) => ({
        ...prev,
        notifications: {
          ...prev.notifications,
          lastHydrationNotifiedAt: Date.now(),
        },
      }));
      setNotificationFeedback(`Aviso enviado: "${content.title}"`);
    } else {
      setNotificationFeedback(
        'No se pudo mostrar la notificación en este contexto del navegador.',
      );
    }
  };

  const handleConfirmPayment = () => {
    setModal(null);
    setState((prev) => ({
      ...prev,
      lastOrderConfirmed: true,
      consumedCups: prev.consumedCups,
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
    setState({
      ...INITIAL_STATE,
      isAuthenticated: false,
      pendingCheckoutAuth: false,
      lastOrderConfirmed: false,
      screen: '10',
    });
  };

  const defaultAddress =
    state.addresses.find((a) => a.isDefault) || state.addresses[0];

  const renderScreen = () => {
    switch (state.screen) {
      case '01':
        return (
          <Screen01Bienvenida
            pendingCheckoutAuth={state.pendingCheckoutAuth}
            packCups={pricing.totalCups}
            packTotalSol={pricing.finalTotal}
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
            onBrowseAsGuest={() =>
              setState((prev) => ({
                ...prev,
                pendingCheckoutAuth: false,
                screen:
                  prev.previousScreen && TAB_BAR_SCREENS.has(prev.previousScreen)
                    ? prev.previousScreen
                    : '10',
              }))
            }
            onOpenTerms={() => setModal('terms')}
          />
        );

      case '02':
        return (
          <Screen02CrearCuenta
            authMode={state.authMode}
            pendingCheckoutAuth={state.pendingCheckoutAuth}
            phone={state.phone}
            acceptedTerms={state.acceptedTerms}
            onChangeAuthMode={(authMode) =>
              setState((prev) => ({...prev, authMode}))
            }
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
              setState((prev) => {
                const nextScreen = resolvePostOtpScreen({
                  authMode: prev.authMode,
                  pendingCheckoutAuth: prev.pendingCheckoutAuth,
                });
                if (prev.authMode === 'login') {
                  return {
                    ...prev,
                    isAuthenticated: true,
                    hasOnboarded: true,
                    pendingCheckoutAuth: false,
                    previousScreen: '03',
                    screen: nextScreen,
                  };
                }
                return {
                  ...prev,
                  previousScreen: '03',
                  screen: nextScreen,
                };
              });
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
                packMix: prev.pendingCheckoutAuth
                  ? prev.packMix
                  : getRecommendedMix(favoriteFlavor),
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
            packMix={state.packMix}
            pendingCheckoutAuth={state.pendingCheckoutAuth}
            district={defaultAddress.district}
            onFinishOnboarding={() =>
              setState((prev) => {
                const nextScreen = resolvePostOnboardingScreen(
                  prev.pendingCheckoutAuth,
                );
                return {
                  ...prev,
                  isAuthenticated: true,
                  hasOnboarded: true,
                  pendingCheckoutAuth: false,
                  showWelcomeToast: !prev.pendingCheckoutAuth,
                  previousScreen: '09',
                  screen: nextScreen,
                };
              })
            }
          />
        );

      case '10':
        return (
          <Screen10Inicio
            isAuthenticated={state.isAuthenticated}
            name={state.name}
            avatarColor={state.avatarColor}
            goal={state.goal}
            waterGlasses={state.waterGlasses}
            packMix={state.packMix}
            consumedCups={state.consumedCups}
            lastOrderConfirmed={state.lastOrderConfirmed}
            showWelcomeToast={state.showWelcomeToast}
            onDismissWelcomeToast={() =>
              setState((prev) => ({...prev, showWelcomeToast: false}))
            }
            onSelectGoal={(goal) => setState((prev) => ({...prev, goal}))}
            onToggleCup={handleToggleCup}
            onUpdateWater={handleUpdateWater}
            onSelectProduct={handleSelectProduct}
            onStartAuth={() => startAuthFlow({pendingCheckout: false})}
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
            isAuthenticated={state.isAuthenticated}
            packMix={state.packMix}
            onUpdateMix={handleUpdateMix}
            onGoCheckout={() => {
              if (canAccessCheckout(state.isAuthenticated)) {
                navigate('14');
              } else {
                startAuthFlow({pendingCheckout: true});
              }
            }}
          />
        );

      case '14':
        if (!canAccessCheckout(state.isAuthenticated)) {
          return (
            <Screen01Bienvenida
              pendingCheckoutAuth={true}
              packCups={pricing.totalCups}
              packTotalSol={pricing.finalTotal}
              onStartSignup={() =>
                startAuthFlow({pendingCheckout: true, mode: 'signup'})
              }
              onStartLogin={() =>
                startAuthFlow({pendingCheckout: true, mode: 'login'})
              }
              onBrowseAsGuest={() => navigate('13')}
              onOpenTerms={() => setModal('terms')}
            />
          );
        }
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
            isAuthenticated={state.isAuthenticated}
            packMix={state.packMix}
            lastOrderConfirmed={state.lastOrderConfirmed}
            onGoPack={() => navigate('13')}
            onBackToStore={() => navigate('10')}
            onOpenWhatsapp={() => setModal('whatsapp')}
          />
        );

      case '16':
        return (
          <Screen16Perfil
            isAuthenticated={state.isAuthenticated}
            name={state.name}
            phone={state.phone}
            avatarColor={state.avatarColor}
            goal={state.goal}
            packMix={state.packMix}
            paymentMethod={state.paymentMethod}
            lastOrderConfirmed={state.lastOrderConfirmed}
            onSelectGoal={(goal) => setState((prev) => ({...prev, goal}))}
            onStartAuth={() => startAuthFlow({pendingCheckout: false})}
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
            isAuthenticated={state.isAuthenticated}
            goal={state.goal}
            notifications={state.notifications}
            paymentMethod={state.paymentMethod}
            notificationPermission={notificationPermission}
            notificationFeedback={notificationFeedback}
            onToggleNotification={handleToggleNotification}
            onToggleHydrationReminder={() => void handleToggleHydrationReminder()}
            onChangeHydrationInterval={handleChangeHydrationInterval}
            onSendTestWaterNotification={() => void handleSendTestWaterNotification()}
            onSelectPayment={(paymentMethod) =>
              setState((prev) => ({...prev, paymentMethod}))
            }
            onBack={() => navigate('16')}
            onOpenWhatsapp={() => setModal('whatsapp')}
            onOpenTerms={() => setModal('terms')}
            onStartAuth={() => startAuthFlow({pendingCheckout: false})}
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
            hydrationReminderEnabled={state.notifications.hydrationReminder}
            hydrationIntervalMinutes={state.notifications.hydrationIntervalMinutes}
            notificationPermission={notificationPermission}
            notificationFeedback={notificationFeedback}
            onUpdateWater={handleUpdateWater}
            onToggleHydrationReminder={() => void handleToggleHydrationReminder()}
            onChangeHydrationInterval={handleChangeHydrationInterval}
            onSendTestWaterNotification={() => void handleSendTestWaterNotification()}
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
