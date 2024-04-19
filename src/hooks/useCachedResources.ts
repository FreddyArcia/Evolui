import { checkForUpdates } from '@Evolui/utils'
import { logErrorToFirestore } from '@Evolui/utils/logError'

import { useEffect, useState } from 'react'

export const useCachedResources = (): boolean => {
  const [isLoadingComplete, setIsLoadingComplete] = useState(false)

  useEffect(() => {
    async function loadResourcesAndDataAsync() {
      try {
        await checkForUpdates(true)
      } catch (error) {
        logErrorToFirestore('[useCachedResources]', error)
        // We might want to provide this error information to an error reporting service
        console.warn(error)
      } finally {
        setIsLoadingComplete(true)
      }
    }

    loadResourcesAndDataAsync()
  }, [])

  return isLoadingComplete
}
