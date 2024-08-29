import React, { useContext } from 'react'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { LandingHeader } from '@Evolui/components'
import { Box, Spacer, Text, addAlphaToColor, shadows, switchColor } from '@Evolui/design-system'
import { ItemAccordion2Actions } from '../Training/components/Accordion/ItemAccordion2Actions'
import { useExerciseAlternatives } from './hooks/useExerciseAlternatives'
import { TrainingContext, TrainingStorePlayer, useColorScheme } from '@Evolui/contexts'
import { Cta } from './components/cta'
import { Dimensions, View } from 'react-native'
import { useRouter } from 'expo-router'

export const ExerciseAlternativesScreen = ({
  variant,
  forcedTrainingData,
  setForcedTrainingData,
  onCallBack,
}: {
  variant?: 'screen' | 'view'
  forcedTrainingData?: TrainingStorePlayer
  setForcedTrainingData?: (data: TrainingStorePlayer) => void
  onCallBack?: () => void
}) => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
  const { trainingData, setTrainingData } = useContext(TrainingContext)
  const { back } = useRouter()
  const { title, itemActivated, activatedId, handleIsOpenId, handleSelected } =
    useExerciseAlternatives(
      forcedTrainingData ?? trainingData,
      setForcedTrainingData ?? setTrainingData
    )
  if (variant === 'view') {
    return (
      <View
        style={{
          padding: 0,
          backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
          marginTop: -35,
          height: height,
        }}
      >
        <Box style={{ marginTop: -35,height: height / 1.15, }}>
          <LandingHeader
            customCallBack={onCallBack}
            title={<Text.H3Bold textAlign="center">{title}</Text.H3Bold>}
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
                const round = itemActivated.round
                return (
                  <ItemAccordion2Actions
                    key={item.id}
                    alternative={item}
                    onCallBack={handleIsOpenId}
                    round={round!}
                    activatedId={activatedId!}
                  />
                )
              })}
            </Box>
          </Box>
        </Box>
        <Cta
          handleSelected={() => {
            handleSelected()
            onCallBack!()
          }}
          activatedId={activatedId}
        />
      </View>
    )
  }
  return (
    <StandardView
      cta={
        <Cta
          handleSelected={() => {
            handleSelected()
            back()
          }}
          activatedId={activatedId}
        />
      }
      topColor="body_secondary_bg"
    >
      <Box>
        <LandingHeader
          title={<Text.H3Bold textAlign="center">{trainingData.generalData?.title}</Text.H3Bold>}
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
              const round = itemActivated.round
              return (
                <ItemAccordion2Actions
                  key={item.id}
                  alternative={item}
                  onCallBack={handleIsOpenId}
                  round={round!}
                  activatedId={activatedId!}
                />
              )
            })}
          </Box>
        </Box>
      </Box>
    </StandardView>
  )
}
