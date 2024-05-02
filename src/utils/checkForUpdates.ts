// import { isDevelopment } from '@Evolui/constants'
// import * as Updates from 'expo-updates'
// import i18n from 'i18next'

// import { alert } from './alert'
// import { wait } from './wait'
// import { logErrorToFirestore } from './logError'

// let isAlertOpened = false

export const checkForUpdates = async (shouldReload?: boolean) => {
  return
  // if (isDevelopment) return
  // try {
  //   const update = await Updates.checkForUpdateAsync()

  //   if (!update.isAvailable) return
  //   await Updates.fetchUpdateAsync()

  //   if (shouldReload) {
  //     await wait(500)
  //     await Updates.reloadAsync()
  //     return
  //   }

  //   if (isAlertOpened) return
  //   isAlertOpened = true

  //   alert(i18n.t('update.alert_title'), i18n.t('update.alert_message'), [
  //     {
  //       text: i18n.t('common.cancel'),
  //       onPress: () => {
  //         isAlertOpened = false
  //       },
  //       style: 'cancel',
  //     },
  //     {
  //       text: i18n.t('update.restart'),
  //       onPress: async () => {
  //         await Updates.reloadAsync()
  //       },
  //     },
  //   ])
  // } catch (error) {
  //   logErrorToFirestore('[checkForUpdates]', error)
  //   console.log('There was some error while checking updates', error)
  // }
}
