import { useEffect, useState } from 'react'
import NetInfo from '@react-native-community/netinfo'

export const useInternetConnection = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null)

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      //console.log('[NetInfo.addEventListener isInternetReachable]',state.isInternetReachable)
      setIsConnected(state.isInternetReachable)
    })

    return () => unsubscribe()
  }, [])

  return isConnected
}

export default useInternetConnection
