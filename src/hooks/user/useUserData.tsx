import { useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import useFirestoreData from '../firebase/useFirestoreData'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { signatureRLdev } from '@Evolui/lib/signatureConsole'

function useUserData() {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)

  // Cargar datos desde Firestore
  const { firestoreData, loading, error } = useFirestoreData(
    'document',
    `users/${appStore?.user?.user_uuid}`
  )
  useEffect(() => {
    const loadState = async () => {
      console.log(signatureRLdev, 'color: #fdcb6e;');
      const storedValue = await AsyncStorage.getItem('appStore')
      if (storedValue && !appStore) {
        console.log('[appStore DONE]', appStore)
        const asyncStorageData: AppStore = JSON.parse(storedValue)
        setAppStore(asyncStorageData)
      }
    }

    loadState()
  }, [])

  useEffect(() => {
    if (firestoreData) {
      console.log('[firestoreData DONE]')
    }
  }, [firestoreData])

  useEffect(() => {
    const saveState = async () => {
      if (appStore) {
        console.log('[AsyncStorage DONE]')
        await AsyncStorage.setItem('appStore', JSON.stringify(appStore))
      }
    }

    saveState()
  }, [appStore])

  return { appStore, setAppStore, firestoreData, loading, error }
}

export default useUserData
