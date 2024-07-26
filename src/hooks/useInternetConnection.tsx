import { useEffect, useState } from 'react'
import NetInfo from '@react-native-community/netinfo'
import { logErrorToFirestore } from '@Evolui/utils/logError'

export const useInternetConnection = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null)

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isInternetReachable === null) {
        console.info('Info:', {
          isInternetReachable: state.isInternetReachable,
        });
        // logErrorToFirestore('NetInfo returned null for isInternetReachable, which may indicate a problem', {
        //   isInternetReachable: state.isInternetReachable,
        // });
      } else {
        console.info('Info:', {
          isInternetReachable: state.isInternetReachable,
        });
      }
      setIsConnected(state.isInternetReachable)
    });

    return () => unsubscribe()
  }, [])

  return isConnected
}

export default useInternetConnection
