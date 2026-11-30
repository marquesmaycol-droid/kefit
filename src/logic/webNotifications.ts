export type WebNotificationPermissionState =
  | NotificationPermission
  | 'unsupported';

export function isWebNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getWebNotificationPermission(): WebNotificationPermissionState {
  if (!isWebNotificationSupported()) return 'unsupported';
  return window.Notification.permission;
}

export async function requestWebNotificationPermission(): Promise<WebNotificationPermissionState> {
  if (!isWebNotificationSupported()) return 'unsupported';
  if (window.Notification.permission === 'granted') return 'granted';
  try {
    return await window.Notification.requestPermission();
  } catch {
    return window.Notification.permission;
  }
}

export interface LocalNotificationDispatchResult {
  sent: boolean;
  reason?: 'unsupported' | 'denied' | 'default' | 'error';
}

export async function dispatchLocalWebNotification(params: {
  title: string;
  body: string;
  tag?: string;
  onClick?: () => void;
}): Promise<LocalNotificationDispatchResult> {
  if (!isWebNotificationSupported()) {
    return {sent: false, reason: 'unsupported'};
  }

  const permission = window.Notification.permission;
  if (permission === 'denied') {
    return {sent: false, reason: 'denied'};
  }
  if (permission !== 'granted') {
    return {sent: false, reason: 'default'};
  }

  const options: NotificationOptions = {
    body: params.body,
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    tag: params.tag ?? 'kefit-water-reminder',
  };

  try {
    const notification = new window.Notification(params.title, options);
    notification.onclick = () => {
      try {
        window.focus();
      } catch {
        // Ignore focus errors in restricted contexts
      }
      params.onClick?.();
      notification.close();
    };
    return {sent: true};
  } catch {
    // Android Chrome PWAs with an active Service Worker require reg.showNotification
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      try {
        const reg = await navigator.serviceWorker.ready;
        await reg.showNotification(params.title, options);
        return {sent: true};
      } catch {
        return {sent: false, reason: 'error'};
      }
    }
    return {sent: false, reason: 'error'};
  }
}
