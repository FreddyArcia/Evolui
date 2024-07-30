import { router } from 'expo-router'
import { useCallback } from 'react'

export const useNavigateTo = () => {
  const toHome = useCallback(() => {
    router.navigate({
      pathname: 'home',
    })
  }, [])
  const toTraining = useCallback(() => {
    router.navigate({
      pathname: 'training',
    })
  }, [])
  const toAlternatives = useCallback(() => {
    router.navigate({
      pathname: 'training/exercise-alternatives',
    })
  }, [])
  const toAdditionalInfo = useCallback(() => {
    router.navigate({
      pathname: 'training/exercise-aditional_info',
    })
  }, [])

  return { toHome, toTraining, toAlternatives, toAdditionalInfo }
}
