import * as Notifications from 'expo-notifications'
import { updateNotificationStatus } from '@Evolui/api/firestore/fitness/notifications'

export const handleNotificationResponse = async (
  response: Notifications.NotificationResponse,
  navigateToHomeView: () => void
) => {
  try {
    const notificationData = response.notification.request.content.data

    const user_uuid = notificationData?.user_uuid
    const notification_uuid = notificationData?.notification_uuid

    // Check if notification_uuid and user_uuid exist before proceeding
    if (!notification_uuid || !user_uuid) {
      console.error('Missing notification_uuid or user_uuid in notification data.')
      return
    }

    // Update the status in Firestore
    await updateNotificationStatus(user_uuid, notification_uuid, 'sent')
    console.log(`Notification ${notification_uuid} status updated to 'sent'`)

    // Navigate to home views
    navigateToHomeView()
  } catch (error) {
    console.error('Error handling notification response:', error)
  }
}
