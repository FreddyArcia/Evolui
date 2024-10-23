import { getPendingNotifications } from '@Evolui/api/firestore/fitness/notifications'
import { NotificationData } from '@Evolui/screens/Fitness/type'
import * as Notifications from 'expo-notifications'

export const scheduleFitnessNotifications = async (user_uuid: string) => {
  const { status } = await Notifications.requestPermissionsAsync()
  if (status !== 'granted') {
    console.log('status', status)

    alert('Permission not granted for notifications!')
    return
  }

  try {
    const pendingNotifications = await getPendingNotifications(user_uuid)

    const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync()

    if (scheduledNotifications.length > 0) {
      console.log('Clearing existing notifications')
      await Notifications.cancelAllScheduledNotificationsAsync()
    }

    const schedulingPromises = pendingNotifications.map((notification) =>
      scheduleNotification(notification)
    )
    await Promise.all(schedulingPromises)
    console.log('All pending notifications have been successfully scheduled.')
  } catch (error) {
    console.error('Error in handleFirebaseSave:', error)
  }
}

const scheduleNotification = async (notification: NotificationData) => {
  const { date, hour } = notification

  // Combine the date and hour into a single Date object
  const [year, month, day] = date.split('-')
  const [hourPart, minutePart] = hour.split(':')

  const notificationDate = new Date(
    parseInt(year),
    parseInt(month) - 1,
    parseInt(day),
    parseInt(hourPart),
    parseInt(minutePart)
  )

  // Log the current time and the notification time for debugging
  const now = new Date()

  // Check if the date is valid and in the future
  if (notificationDate <= now) {
    console.warn('The notification date is in the past:', notificationDate)
    return
  }

  // Schedule the notification
  await Notifications.scheduleNotificationAsync({
    content: {
      title: notification.title,
      body: notification.body,
      sound: true,
      data: {
        user_uuid: notification.user_uuid,
        training_uuid: notification.training_uuid,
        notification_uuid: notification.uuid,
      },
    },
    trigger: {
      date: notificationDate,
    },
  })
}
