import { useColorScheme } from '@Evolui/contexts'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useRouter } from 'expo-router'
import React, { useContext, useState } from 'react'
import { LandingHeader } from '@Evolui/components'
import {
  Absolute,
  Box,
  Button,
  GradientBox,
  Spacer,
  Text,
  addAlphaToColor,
  shadows,
  switchColor,
} from '@Evolui/design-system'
import { useTrainingData } from '../TrainingPlayer/hook'
import { ItemAccordionV2 } from '../Training/components/Accordion/ItemAccordionV2'

export const ExerciseAlternativesScreen = () => {
  const { colorScheme } = useColorScheme()
  const { trainingData, setTrainingData } = useContext(TrainingContext)
  const { itemActivated, trainingIds } = useTrainingData(trainingData)
  const [activatedId, setActivatedId] = useState<number | null>(null)
  const [exerciseIndex, roundIndex, stageIndex] = trainingIds

  const handleIsOpenId = (altId: number) => {
    setActivatedId(altId)
    console.log('\n[handleIsOpenId]', altId)
  }
  const { back } = useRouter()
  const handleSelected = () => {
    const trainingStages = trainingData.activeTraining?.training_stages!

    const exercises = trainingStages.map((stage, sIdx) => {
      if (sIdx !== stageIndex) return stage

      const updatedRounds = stage.rounds.map((round, rIdx) => {
        if (rIdx !== roundIndex) return round

        const updatedExercises = round.exercises?.map((exercise, eIdx) => {
          if (eIdx !== exerciseIndex) return exercise
          const updatedAlternative = exercise.alternative.map((alternative) => {
            if (alternative.id !== activatedId) {
              return { ...alternative, is_selected: false }
            }
            return { ...alternative, is_selected: true }
          })
          return { ...exercise, alternative: updatedAlternative }
        })

        return { ...round, exercises: updatedExercises }
      })

      return { ...stage, rounds: updatedRounds }
    })

    console.log(
      '\n[Exercises] ',
      exercises[stageIndex].rounds[roundIndex].exercises![exerciseIndex].alternative.find(
        (i) => i.is_selected
      )?.title
    )
    setTrainingData({
      ...trainingData,
      activeTraining: {
        ...trainingData.activeTraining,
        training_stages: exercises,
      },
    })
    back()
  }
  return (
    <StandardView
      cta={
        <Box width={'100%'}>
          {activatedId && (
            <Box width={'100%'} px={20} mb={8} zIndex={1}>
              <Button.Primary onPress={handleSelected} style={{ width: '100%' }}>
                Guardar
              </Button.Primary>
            </Box>
          )}
          <Absolute zIndex={0} bottom={-24} left={0} height={'120%'} width={'100%'}>
            <GradientBox
              height={'100%'}
              width={'100%'}
              colors={[
                addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 'transparent'),
                addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 90),
                addAlphaToColor(switchColor(colorScheme, 'body_primary_bg')),
              ]}
            />
          </Absolute>
        </Box>
      }
      topColor="body_secondary_bg"
    >
      <Box
        backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
        style={{ minHeight: 768 }}
      >
        <LandingHeader
          title={<Text.H2Bold textAlign="center">{trainingData.generalData?.title}</Text.H2Bold>}
        />
        <Box p={20}>
          <Text>Seleciona um exercício para substituir o -nome do exercício- </Text>
          <Spacer y={16} />
          <Box
            style={{
              overflow: 'hidden',
              backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
              borderColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_border'), 30),
              borderWidth: 1,
              borderRadius: 12,
            }}
            {...shadows['1']}
          >
            {itemActivated.exercise?.alternative.map((item) => {
              return (
                <ItemAccordionV2 key={item.id} alternative={item} onCallBack={handleIsOpenId} />
              )
            })}
          </Box>
        </Box>
      </Box>
    </StandardView>
  )
}
