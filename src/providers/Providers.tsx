import { AppLoading } from '@Evolui/components'
import { useAppStateActive } from '@Evolui/hooks'

import { checkForUpdates } from '@Evolui/utils'
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import { PortalProvider } from '@gorhom/portal'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { FC, PropsWithChildren } from 'react'
import { StyleSheet } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { ColorSchemeProvider } from './ColorSchemeProvider'
import { NotificationsProvider } from './NotificatedProvider'
import { NotificationProvider as ExpoNotificationsProvider } from './NotificationProvider'

const queryClient = new QueryClient({})

export const Providers: FC<PropsWithChildren> = ({ children }) => {
  useAppStateActive(checkForUpdates, false)

  return (
    <GestureHandlerRootView style={styles.gestureHandlerRootView}>
      <PortalProvider>
        <ColorSchemeProvider>
          <SafeAreaProvider>
            <ExpoNotificationsProvider>
              {/* @ts-expect-error: error comes from a react-native-notificated library which doesn't have declared children in types required in react 18 */}
              <NotificationsProvider>
                <QueryClientProvider client={queryClient}>
                  <AppLoading>
                    <BottomSheetModalProvider>{children}</BottomSheetModalProvider>
                  </AppLoading>
                </QueryClientProvider>
              </NotificationsProvider>
            </ExpoNotificationsProvider>
          </SafeAreaProvider>
        </ColorSchemeProvider>
      </PortalProvider>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  gestureHandlerRootView: {
    flex: 1,
  },
})
