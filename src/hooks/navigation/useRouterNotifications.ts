import * as Notifications from 'expo-notifications'
import { useEffect } from 'react'
import { Platform } from 'react-native'
import { useNavigateTo } from '../useNavigateTo'
import { handleNotificationResponse } from '@Evolui/lib/handleNotificationResponse'

function useRouterNotificationsNative() {
  const { goToHomeViews } = useNavigateTo()
  useEffect(() => {
    
    // Set iOS notification presentation options
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true, // Show alert when notification is received
        shouldPlaySound: true, // Play sound
        shouldSetBadge: true, // Set app icon badge
      }),
    })

    const subscription = Notifications.addNotificationResponseReceivedListener((response) => {
      handleNotificationResponse(response, () => goToHomeViews({ subView: 'home' }))
    })

    const foregroundSubscription = Notifications.addNotificationReceivedListener((notification) => {
      console.log('Notification received in foreground:', notification)
    })

    // Clean up the listeners on component unmount
    return () => {
      subscription.remove()
      foregroundSubscription.remove()
    }
  }, [])
}

export const useRouterNotifications =
  Platform.OS !== 'web' ? useRouterNotificationsNative : () => null
