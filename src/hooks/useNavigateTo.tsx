import { router } from 'expo-router'
import { useCallback } from 'react'

const HomeRootName = 'home'
const TrainingRootName = 'training'

type HomeViews = typeof HomeRootName | 'tasks' | 'weeklyPlan' | 'weeklyPlanCalendar'
type TrainingViews =
  | typeof TrainingRootName
  | 'exercise-alternatives'
  | 'exercise-aditional_info'
  | 'training-player'
  | 'training-calendar'
  | 'training-end'

export const useNavigateTo = () => {
  // Home
  const goToHomeViews = useCallback((subView: HomeViews, nestedView?: string) => {
    let path = subView !== HomeRootName ? `${HomeRootName}/${subView}` : HomeRootName

    if (nestedView) {
      path = `${path}/${nestedView}`
    }

    router.navigate({
      pathname: path,
    })
  }, [])

  // Training
  const goToTrainingViews = useCallback((subView?: TrainingViews) => {
    router.navigate({
      pathname: subView !== TrainingRootName ? `${TrainingRootName}/${subView}` : TrainingRootName,
    })
  }, [])

  return {
    goToHomeViews,
    goToTrainingViews,
  }
}
