import { router } from 'expo-router'
import { useCallback } from 'react'

const HomeRootName = 'home'
const FitnessRootName = 'fitness'
const TrainingRootName = 'training'

type HomeViews = typeof HomeRootName | 'tasks' | 'weeklyPlan' | 'weeklyPlanCalendar'
type FitnessViews = typeof FitnessRootName | 'filters' | 'programs' | 'trainers'
type FitnessSubViews = 'filtering-result'| 'fitness-calendar' | 'reschedule-fitness-calendar' |'detail'

type TrainingViews =
  | typeof TrainingRootName
  | 'exercise-alternatives'
  | 'exercise-aditional_info'
  | 'training-player'
  | 'training-calendar'
  | 'training-end'

type GoToHomeViewsProps = {
  subView: HomeViews
  nestedView?: string
  params?: Record<string, any>
}

type FitnessParams = {
  view: 'programs' | 'training-isolateds'
  place: string
  level: string
  style: string
  objective: string
  trainer: string
  program_uuid: string
  trainer_uuid: string
  training_uuid: string
}

type GoToFitnessViewsProps = {
  subView: FitnessViews
  nestedView?: FitnessSubViews
  params?: Partial<FitnessParams>
}

type GoToTrainingViewsProps = {
  subView: TrainingViews
  nestedView?: string
  params?: {uuid: string}
}

export const useNavigateTo = () => {
  // Home
  const goToHomeViews = useCallback(({ subView, nestedView, params }: GoToHomeViewsProps) => {
    let path = subView !== HomeRootName ? `${HomeRootName}/${subView}` : HomeRootName

    if (nestedView) {
      path = `${path}/${nestedView}`
    }

    router.navigate({
      pathname: path,
      params,
    })
  }, [])

  // Fitness
  const goToFitnessViews = useCallback(({ subView, nestedView, params }: GoToFitnessViewsProps) => {
    let path = subView !== FitnessRootName ? `${FitnessRootName}/${subView}` : FitnessRootName

    if (nestedView) {
      path = `${path}/${nestedView}`
    }

    router.navigate({
      pathname: path,
      params,
    })
  }, [])

  // Training
  const goToTrainingViews = useCallback(({ subView, nestedView, params }: GoToTrainingViewsProps) => {
    router.navigate({
      pathname: subView !== TrainingRootName ? `${TrainingRootName}/${subView}` : TrainingRootName,
    })
  }, [])

  return {
    goToHomeViews,
    goToTrainingViews,
    goToFitnessViews,
  }
}
