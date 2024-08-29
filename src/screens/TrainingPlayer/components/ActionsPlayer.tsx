import { Box, shadows, Text, Row, Column } from '@Evolui/design-system'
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
import { ResponseHandlePlayer, useHandlePlayer } from '../lib/useHandlePlayer'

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

  const { exercise, category, round } = itemActivated

  const alternaticeActive = useMemo(
    () => exercise?.alternative.find((i) => i.is_selected),
    [exercise]
  )
  const trainingState = useCurrentTrainingState(trainingData)
  const { setsDataLS, IDs_collections } = useExerciseHistory()
  const { goToTrainingViews } = useNavigateTo()

  const handleRestTime = (totalRestTime: number) => {
    setTotalRestTime(totalRestTime)
    setExCounterType!((prev) => ({
      ...prev,
      isResting: true,
      restTime: totalRestTime,
    }))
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

      return () => clearTimeout(timeoutId)
    }
  }, [exCounterType?.restTime, exCounterType?.isResting])

  const { handleAction } = useHandlePlayer(
    trainingState,
    updateExerciseStatus,
    setIsTraining,
    setExCounterType
  )

  const manageTrainingProcess = async (action: ActionsPlayer) => {
    await handleAction(action)
      .then(({ initiateRest, type }: ResponseHandlePlayer) => {
        console.log('manageTrainingProcess action:', action, ' Type:', type, 'initiateRest:', initiateRest)
        if (initiateRest && exCounterType && isTraining) {
          const totalRestTime = type !== 'short' ? round?.rest_round! : round?.rest_final_round!
          handleRestTime(totalRestTime)
        }
      })
      .finally(() => handleAddRecord({ appStore, IDs_collections, category, setsDataLS }))
  }

  useEffect(() => {
    const handleForwardAction = async () => {
      await handleAddRecord({ appStore, IDs_collections, category, setsDataLS })
    }
    if (itemActivated) {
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
                  <Text.BodyBold style={{ color: '#3479F6' }}>
                    {alternaticeActive?.type === 'repeat'
                      ? alternaticeActive?.repeats_by_sets
                      : alternaticeActive?.time_by_sets}
                  </Text.BodyBold>
                  <Text style={{ color: '#3479F6' }}>
                    {alternaticeActive?.type === 'repeat' ? 'reps' : 'segundos'}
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
              variant === 'itemPlayer' && onCallBack!('close')
              goToTrainingViews('exercise-alternatives')
            }}
            toAdditionalInfo={() => {
              variant === 'itemPlayer' && onCallBack!('close')
              goToTrainingViews('exercise-aditional_info')
            }}
          />
          {variant === 'itemPlayer' && nextItem && nextItem?.exercise && (
            <Box px={10}>
              <ItemList round={nextItem.round!} exercise={nextItem?.exercise!} variant={variant} />
            </Box>
          )}
        </Box>
      </Box>
      {variant === 'listPlayer' && <AbsoluteGradientBox />}
    </Box>
  )
}
