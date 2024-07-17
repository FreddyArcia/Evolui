import { useColorScheme } from '@Evolui/contexts'
import { Column, Icon, Row, switchColor } from '@Evolui/design-system'
import { useContext, useMemo } from 'react'
import { AlternativeTraining, Exercise, RoundTraining } from '@Evolui/api/training/type'
import { useCurrentTrainingState } from '@Evolui/screens/TrainingPlayer/hook/useCurrentTrainingState'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { useAtom } from 'jotai'
import { isTrainingStateAtom } from '@Evolui/store/training'
import { ButtonAtom } from '../button'
import { RenderItemRow } from './components/renderItemRow'

export const ItemList = ({
  onCallBack,
  isActiveIcon,
  needArrowIcon,
  isCommandsPlayer,
  round,
  exercise,
  restTime,
}: {
  round?: RoundTraining
  onCallBack?: () => void
  isActiveIcon?: boolean
  needArrowIcon?: boolean
  isCommandsPlayer?: boolean
  exercise: Exercise
  restTime?: number
}) => {
  const { colorScheme } = useColorScheme()
  const alternativeSelected: AlternativeTraining | undefined = useMemo(
    () => exercise.alternative?.find((item) => item.is_selected),
    [exercise.alternative]
  )

  if (!alternativeSelected) {
    return
  }

  const { trainingData } = useContext(TrainingContext)

  if (!trainingData) {
    return
  }

  const trainingState = useCurrentTrainingState(trainingData)
  const currentExercise = trainingState ? trainingState.currentExercise : null
  const isActiveItem = useMemo(() => exercise === currentExercise, [exercise, currentExercise])
  const [isTraining] = useAtom(isTrainingStateAtom)

  return (
    <ButtonAtom variant="link" onPress={onCallBack}>
      <Row
        style={{ gap: 4 }}
        alignItems="stretch"
        justifyContent="space-between"
        backgroundColor={
          isActiveItem && !isCommandsPlayer && isTraining
            ? switchColor(colorScheme, 'body_secondary_bg')
            : 'transparent'
        }
        p={8}
      >
        {needArrowIcon ? (
          <Column width={needArrowIcon ? '10/12' : '100%'} style={{ flex: 1, height: 'auto' }}>
            <RenderItemRow
              restTime={restTime}
              exercise={exercise}
              alternativeSelected={alternativeSelected}
              isCommandsPlayer={isCommandsPlayer}
              round={round}
            />
          </Column>
        ) : (
          <RenderItemRow
            restTime={restTime}
            exercise={exercise}
            alternativeSelected={alternativeSelected}
            isCommandsPlayer={isCommandsPlayer}
            round={round}
          />
        )}
        {needArrowIcon && (
          <Column
            width={40}
            opacity={exercise.is_done ? 0.5 : 1}
            alignItems="center"
            justifyContent="center"
          >
            {isActiveIcon ? (
              <Icon name="arrow-up-s-line" size={20} />
            ) : (
              <Icon name="arrow-down-s-line" size={20} />
            )}
          </Column>
        )}
      </Row>
    </ButtonAtom>
  )
}
