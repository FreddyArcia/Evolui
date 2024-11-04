import { deleteToken } from '@Evolui/services'
import { appStoreAtom } from '@Evolui/store/store'
import AsyncStorage from '@react-native-async-storage/async-storage'

import { useAtom } from 'jotai'

export async function signOut() {
  const [, setAppStore] = useAtom(appStoreAtom)
  await deleteToken()
  AsyncStorage.removeItem('appStore');
  setAppStore(null)
}
