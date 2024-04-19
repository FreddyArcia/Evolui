// FIXME: see how why did you render works
// import './wdyr'

// This is added to support web for reaniamted: https://github.com/software-mansion/react-native-reanimated/issues/4140#issuecomment-1455209588
import 'setimmediate'
import 'react-native-reanimated'

import 'fast-text-encoding'
import 'react-native-url-polyfill/auto'

// Rest imports
import '@Evolui/i18n'
import { enableAndroidBackgroundNotificationListener } from '@Evolui/services'
import * as Device from 'expo-device'
import 'expo-router/entry'
import { logErrorToFirestore } from '@Evolui/utils/logError'

// TODO: Uncomment reactotron setup when using
// const isUsingReactotron = true
// if (__DEV__ && isUsingReactotron && !process.env.JEST_WORKER_ID) {
//   require('./ReactotronConfig')
// }

// Workaround for the notifications received in background on android
// src: https://github.com/expo/expo/issues/14078#issuecomment-1041294084
if (Device.isDevice) {
  try {
    enableAndroidBackgroundNotificationListener();
    logErrorToFirestore('[Iniciamos]', 'ESTO NO ES UN ERROR, ES PARA HACER TEST')
  } catch (error) {
    logErrorToFirestore('Failed to initialize background notification listener', error);
  }
}
