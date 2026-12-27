import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { T } from '../texts';

if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

async function ensurePermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  let status = current.status;
  if (status !== 'granted') {
    const requested = await Notifications.requestPermissionsAsync();
    status = requested.status;
  }
  return status === 'granted';
}

async function ensureChannel(): Promise<void> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('mediciones', {
      name: T.notifications.channelName,
      importance: Notifications.AndroidImportance.DEFAULT,
      sound: null,
    });
  }
}

export async function scheduleMonthlyReminder(): Promise<boolean> {
  if (Platform.OS === 'web') return false;

  try {
    if (!(await ensurePermission())) return false;
    await ensureChannel();

    const existing = await Notifications.getAllScheduledNotificationsAsync();
    for (const n of existing) {
      if (n.content.data && (n.content.data as any).kind === 'medicion_reminder') {
        await Notifications.cancelScheduledNotificationAsync(n.identifier);
      }
    }

    const next = new Date();
    next.setDate(next.getDate() + 30);
    next.setHours(10, 0, 0, 0);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: T.notifications.reminder.title,
        body: T.notifications.reminder.body,
        data: { kind: 'medicion_reminder' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: next,
        channelId: Platform.OS === 'android' ? 'mediciones' : undefined,
      },
    });

    return true;
  } catch (e) {
    console.warn('No se pudo programar el recordatorio:', e);
    return false;
  }
}

export async function scheduleTestReminder(seconds: number): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  try {
    if (!(await ensurePermission())) return false;
    await ensureChannel();

    const next = new Date(Date.now() + seconds * 1000);
    await Notifications.scheduleNotificationAsync({
      content: {
        title: T.notifications.test.title,
        body: T.notifications.test.body,
        data: { kind: 'medicion_reminder_test' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: next,
        channelId: Platform.OS === 'android' ? 'mediciones' : undefined,
      },
    });
    return true;
  } catch (e) {
    console.warn('No se pudo programar la notificación de prueba:', e);
    return false;
  }
}
