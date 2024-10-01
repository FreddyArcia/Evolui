import { useColorScheme } from '@Evolui/contexts'
import { Column, Icon, Row, switchColor } from '@Evolui/design-system'
import { useContext, useMemo } from 'react'
import { AlternativeTraining } from '@Evolui/api/training/type'
import { useCurrentTrainingState } from '@Evolui/screens/TrainingPlayer/hook/useCurrentTrainingState'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { useAtom } from 'jotai'
import { isTrainingStateAtom } from '@Evolui/store/training'
import { ButtonAtom } from '../button'
import { RenderItemRow } from './components/renderItemRow'
import { ItemListProps } from './type'

export const ItemList = ({
  variant,
  onCallBack,
  isActiveIcon,
  needArrowIcon,
  isCommandsPlayer,
  round,
  exercise,
  exCounterType
}: ItemListProps) => {
  const { colorScheme } = useColorScheme()

  const alternativeSelected: AlternativeTraining | undefined = useMemo(
    () => exercise?.alternative?.find((item) => item.is_selected),
    [exercise.alternative]
  )

  if (!alternativeSelected) return

  const { trainingData } = useContext(TrainingContext)

  if (!trainingData) return

  const trainingState = useCurrentTrainingState(trainingData)
  const currentExercise = trainingState ? trainingState.currentExercise : null
  const isActiveItem = useMemo(() => exercise === currentExercise, [exercise, currentExercise])
  const [isTraining] = useAtom(isTrainingStateAtom)

  return (
    <ButtonAtom
      variant="link"
      onPress={onCallBack}
      style={[
        variant === 'itemPlayer' && {
          borderWidth: 1,
          backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
          borderColor: switchColor(colorScheme, 'tab_secondary_border'),
          borderStyle: 'solid',
        },
        variant === 'smallList' && {
          borderWidth: 1,
          backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
          borderColor: switchColor(colorScheme, 'tab_secondary_border'),
          borderStyle: 'solid',
        },
        variant === 'simpleList' && {
          borderWidth: 1,
          backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
          borderColor: switchColor(colorScheme, 'tab_secondary_border'),
          borderStyle: 'solid',
        }
      ]}
    >
      <Row
        style={{ gap: 4, borderRadius: 11 }}
        alignItems="stretch"
        justifyContent="space-between"
        backgroundColor={
          isActiveItem && !isCommandsPlayer && isTraining
            ? switchColor(colorScheme, 'tab_secondary_bg')
            : 'transparent'
        }
        p={8}
      >
        {needArrowIcon ? (
          <Column width={needArrowIcon ? '10/12' : '100%'} style={{ flex: 1, height: 'auto' }}>
            <RenderItemRow
              exercise={exercise}
              alternativeSelected={alternativeSelected}
              isCommandsPlayer={isCommandsPlayer!}
              round={round!}
              variant={variant}
            />
          </Column>
        ) : (
          <RenderItemRow
            exercise={exercise}
            alternativeSelected={alternativeSelected}
            isCommandsPlayer={isCommandsPlayer!}
            round={round!}
            variant={variant}
            exCounterType={exCounterType}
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
