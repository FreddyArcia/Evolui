import { FitnessPlace } from '@Evolui/api/strapi/programs/type'
import { TrainingLevel } from '@Evolui/api/strapi/training-isolateds/type'
import { router } from 'expo-router'
import { useCallback } from 'react'

const HomeRootName = 'home'
const FitnessRootName = 'fitness'
const NutritionRootName = 'nutrition'
const ProgressRootName = 'progress'
const TrainingRootName = 'training'

type HomeViews = typeof HomeRootName | 'tasks' | 'weeklyPlan' | 'weeklyPlanCalendar'

type FitnessViews =
  | typeof FitnessRootName
  | 'filters'
  | 'programs'
  | 'trainers'
  | 'records'
  | 'training'

type NutritionViews = typeof NutritionRootName
type ProgressViews = typeof ProgressRootName

type FitnessSubViews =
  | 'filtering-result'
  | 'fitness-calendar'
  | 'detail'
  | 'reschedule-fitness-calendar'
  | 'player'
  | 'training-end'
  | 'exercise-aditional_info'
  | 'training-calendar'
  | 'exercise-alternatives'

type TrainingViews =
  | typeof TrainingRootName
  | 'exercise-alternatives'
  | 'exercise-aditional_info'
  | 'training-calendar'
  | 'training-end'

type GoToHomeViewsProps = {
  subView: HomeViews
  nestedView?: string
  params?: Record<string, any>
}

export type FitnessView = 'programs' | 'training-isolateds' | 'trainer'
export type FitnessListBy = 'wished' | 'trainer' | 'popular' | 'all'

export type FitnessParams = {
  view: FitnessView
  listBy: FitnessListBy
  Location?: FitnessPlace | 'all'
  level: TrainingLevel | 'all'
  Style: string
  Objective: string
  trainer: string
  program_uuid: string
  trainer_uuid: string
  training_uuid: string
  exercise_uuid: string
}

type GoToFitnessViewsProps = {
  subView: FitnessViews
  nestedView?: FitnessSubViews
  params?: Partial<FitnessParams>
}

type GoToNutritionViewsProps = {
  subView: NutritionViews
  nestedView?: string
  params?: Partial<any>
}

type GoToProgressViewsProps = {
  subView: ProgressViews
  nestedView?: string
  params?: Partial<any>
}

type GoToTrainingViewsProps = {
  subView: TrainingViews
  nestedView?: string
  params?: Partial<Trainingparams>
}

export type Trainingparams= {
  uuid: string
  training_uuid: string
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

  // Nutrition
  const goToNutritionViews = useCallback(
    ({ subView, nestedView, params }: GoToNutritionViewsProps) => {
      let path =
        subView !== NutritionRootName ? `${NutritionRootName}/${subView}` : NutritionRootName

      if (nestedView) {
        path = `${path}/${nestedView}`
      }

      router.navigate({
        pathname: path,
        params,
      })
    },
    []
  )

  // Progress
  const goToProgressViews = useCallback(
    ({ subView, nestedView, params }: GoToProgressViewsProps) => {
      let path = subView !== ProgressRootName ? `${ProgressRootName}/${subView}` : ProgressRootName

      if (nestedView) {
        path = `${path}/${nestedView}`
      }

      router.navigate({
        pathname: path,
        params,
      })
    },
    []
  )

  // Training
  const goToTrainingViews = useCallback(
    ({ subView, nestedView, params }: GoToTrainingViewsProps) => {
      let path = subView !== TrainingRootName ? `${TrainingRootName}/${subView}` : TrainingRootName

      if (nestedView) {
        path = `${path}/${nestedView}`
      }

      router.navigate({
        pathname: path,
        params,
      })
    },
    []
  )

  return {
    goToHomeViews,
    goToTrainingViews,
    goToNutritionViews,
    goToProgressViews,
    goToFitnessViews,
  }
}
