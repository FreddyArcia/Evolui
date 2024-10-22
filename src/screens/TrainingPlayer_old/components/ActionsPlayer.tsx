import {
  Box,
  shadows,
  Text,
  Row,
  Column,
  Center,
  addAlphaToColor,
  switchColor,
  Icon,
} from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { useEffect, useMemo, useState } from 'react'
import { ItemList } from '@Evolui/components/atoms/ItemList'
import { CommandsPlayer } from './CommandsPlayer'
import { ActionsPlayer } from '../type'
import { isTrainingStateAtom } from '@Evolui/store/training'
import { useTrainingData, useCurrentTrainingState } from '../hook'
import { useAtom } from 'jotai'
import { styles } from './styles'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useExerciseHistory } from '@Evolui/screens/ExerciseAdditionalInfo/hooks/useExerciseHistory'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { AbsoluteGradientBox } from './AbsoluteGradientBox'
import { ActionsPlayerCommandsProps } from './type'
import { handleAddRecord } from '../lib/handleAddRecord'
import { appTotalRestTime } from '@Evolui/store/training/egerciciosCounter'
import { ResponseHandlePlayer, useHandlePlayer } from '../hook/useHandlePlayer'

export const ActionsPlayerCommands = ({
  onCallBack,
  variant,
  trainingData,
  updateExerciseStatus,
  handleReset,
  setExCounterType,
  exCounterType,
}: ActionsPlayerCommandsProps) => {
  const { colorScheme } = useColorScheme()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [isTraining, setIsTraining] = useAtom(isTrainingStateAtom)
  const [, setTotalRestTime] = useAtom(appTotalRestTime)
  const { itemActivated, nextItem } = useTrainingData(trainingData)
  const { setsDataLS, IDs_collections } = useExerciseHistory(trainingData)
  const { exercise, category, round } = itemActivated
  const alternaticeActive = useMemo(
    () => exercise?.alternative.find((i) => i.is_selected),
    [exercise]
  )

  const [exTime, setExTime] = useState(itemActivated.exercise?.alternative?.find((i) => i.is_selected)?.time_by_sets ?? 0)

  const trainingState = useCurrentTrainingState(trainingData)
  const { goToTrainingViews } = useNavigateTo()
  const handleRestTime = (totalRestTime: number) => {
    setTotalRestTime(totalRestTime)
    setExCounterType!((prev) => ({
      ...prev,
      isResting: true,
      restTime: totalRestTime,
    }))
  }
  const { handleAction } = useHandlePlayer(
    trainingState,
    updateExerciseStatus,
    setIsTraining,
    setExCounterType
  )

  const manageTrainingProcess = async (action: ActionsPlayer) => {
    await handleAction(action)
      .then(({ initiateRest, type }: ResponseHandlePlayer) => {
        if (initiateRest && exCounterType && isTraining) {
          const totalRestTime = type !== 'short' ? round?.rest_round! : round?.rest_final_round!
          handleRestTime(totalRestTime)
        }
      })
      .finally(() => handleAddRecord({ appStore, IDs_collections, category, setsDataLS }))
  }

  useEffect(() => {
    if (exCounterType?.isResting && exCounterType?.restTime > 0) {
      const timeoutId = setTimeout(() => {
        setExCounterType((prev) => ({
          ...prev,
          restTime: prev.restTime > 0 ? prev.restTime - 1 : 0,
          isResting: prev.restTime === 1 ? false : prev.isResting,
        }))
      }, 1000)
      setExTime(alternaticeActive?.time_by_sets! + 1 ?? 0)
      return () => clearTimeout(timeoutId)
    }
  }, [exCounterType?.restTime, exCounterType?.isResting])

  useEffect(() => {
    if (alternaticeActive?.type === 'time' && isTraining && exTime > 0) {
      const intervalId = setInterval(() => {
        setExTime((prev) => {
          if (prev && prev > 0) {
            return prev - 1
          } else {
            clearInterval(intervalId)
            
            return 0
          }
        })
      }, 1000)

      return () => clearInterval(intervalId)
    } else if (alternaticeActive?.type === 'time' && isTraining && exTime === 0) {
      manageTrainingProcess('forward')
    }
  }, [alternaticeActive?.type, isTraining, exTime])

  useEffect(() => {
    const handleForwardAction = async () => {
      await handleAddRecord({ appStore, IDs_collections, category, setsDataLS })
    }
    if (itemActivated) {
      setExTime(itemActivated.exercise?.alternative?.find((i) => i.is_selected)?.time_by_sets ?? 0)
      handleForwardAction()
    }
  }, [itemActivated])

  if (!round || !exercise) {
    return
  }

  return (
    <Box style={styles(colorScheme, variant).playerContainar}>
      <Box style={styles(colorScheme, variant).playerBox}>
        <Box
          style={styles(colorScheme, variant).playerCard}
          {...shadows[variant === 'listPlayer' ? '5' : '0']}
        >
          {variant === 'listPlayer' ? (
            <ItemList
              onCallBack={() => onCallBack!('open')}
              round={round!}
              exercise={exercise}
              exCounterType={exCounterType}
              isCommandsPlayer
            />
          ) : !exCounterType?.isResting ? (
            <Row style={{ gap: 8 }} alignItems="center" px={20} pt={16} py={8}>
              <Column flex={1}>
                <Text.BodyBold>{alternaticeActive?.title}</Text.BodyBold>
                <Text.Body>
                  sets {round?.sets_done! + 1}/{round?.sets}
                </Text.Body>
              </Column>
              <Column style={{ alignItems: 'center' }}>
                <Box style={styles(colorScheme, variant).treiningStep}>
                  <Text.BodyBold style={{ color: switchColor(colorScheme, 'brand_primary_color') }}>
                    {alternaticeActive?.type === 'repeat'
                      ? alternaticeActive?.repeats_by_sets
                      : exTime}
                  </Text.BodyBold>
                  <Text style={{ color: switchColor(colorScheme, 'brand_primary_color') }}>
                    {alternaticeActive?.type === 'repeat' ? 'reps' : 'seg'}
                  </Text>
                </Box>
              </Column>
            </Row>
          ) : (
            <Row p={16}></Row>
          )}
          <CommandsPlayer
            exCounterType={exCounterType}
            handlePlayer={manageTrainingProcess}
            handleReset={handleReset}
            variant={variant}
            toAlternatives={() => {
              variant === 'itemPlayer'
                ? onCallBack!('exercise-alternatives')
                : goToTrainingViews({subView:'exercise-alternatives'})
            }}
            toAdditionalInfo={() => {
              variant === 'itemPlayer'
                ? onCallBack!('exercise-aditional_info')
                : goToTrainingViews({subView:'exercise-aditional_info'})
            }}
          />
          {variant === 'itemPlayer' && (
            <Box px={10}>
              {!!nextItem ? (
                <ItemList round={nextItem.round!} exercise={nextItem.exercise!} variant={variant} />
              ) : (
                <Row
                  style={{ gap: 4, borderRadius: 11 }}
                  alignItems="stretch"
                  justifyContent="space-between"
                  backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
                  p={8}
                >
                  <Row alignItems="center" style={{ gap: 8, width: '100%', flex: 1, height: 75 }}>
                    <Column width={75} height={75} justifyContent="center" alignItems="center">
                      <Center
                        h={'100%'}
                        w={'100%'}
                        style={{
                          backgroundColor: addAlphaToColor(
                            switchColor(colorScheme, 'body_primary_bg'),
                            90
                          ),
                          borderRadius: 12,
                        }}
                      >
                        <Icon
                          size={47}
                          name="trophy-fill"
                          color={switchColor(colorScheme, 'brand_primary_color')}
                        />
                      </Center>
                    </Column>
                    <Column opacity={exercise.is_done ? 0.7 : 1} style={{ flex: 1 }}>
                      <Text.Small>A seguir</Text.Small>
                      <Text.BodyBold>Fim do treino</Text.BodyBold>
                    </Column>
                  </Row>
                </Row>
              )}
            </Box>
          )}
        </Box>
      </Box>
      {variant === 'listPlayer' && <AbsoluteGradientBox />}
    </Box>
  )
}
