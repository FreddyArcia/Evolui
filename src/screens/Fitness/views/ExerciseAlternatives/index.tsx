import React, { useContext, useEffect, useMemo } from 'react'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { LandingHeader } from '@Evolui/components'
import { Box, Spacer, Text, addAlphaToColor, shadows, switchColor } from '@Evolui/design-system'
import { useExerciseAlternatives } from './hooks/useExerciseAlternatives'
import { StagesDataStorePlayer, TrainingContext, useColorScheme } from '@Evolui/contexts'
import { Cta } from './components/cta'
import { Dimensions, View } from 'react-native'
import { useRouter } from 'expo-router'
import { ItemAccordion2Actions } from '../Training/components/Accordion/ItemAccordion2Actions'

export const ExerciseAlternativesScreen = ({
  variant,
  forcedTrainingData,
  setForcedTrainingData,
  onCallBack,
}: {
  variant?: 'screen' | 'view'
  forcedTrainingData?: StagesDataStorePlayer
  setForcedTrainingData?: (data: StagesDataStorePlayer) => void
  onCallBack?: () => void
}) => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
  const { stagesData, setStagesData } = useContext(TrainingContext)
  const { back } = useRouter()
  const { title, itemActivated, activatedId, handleIsOpenId, handleSelected } =
    useExerciseAlternatives(
      forcedTrainingData ?? stagesData,
      setForcedTrainingData ?? setStagesData
    )
  const altSelectedData = useMemo(
    () => itemActivated?.altExercise.find((i) => i.is_selected),
    [itemActivated]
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
        <Box style={{ marginTop: -35, height: height / 1.15 }}>
          <LandingHeader
            customCallBack={onCallBack}
            title={<Text.H3Bold textAlign="center">{title}</Text.H3Bold>}
          />
          <Box p={20}>
            <Text>
              Seleciona um exercício para substituir o{' '}
              {itemActivated?.exercise?.Main_exercise.data?.attributes.Name}
            </Text>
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
              <ItemAccordion2Actions
                key={'main'}
                alternative={{ ...itemActivated?.exercise!, is_selected: true }}
                onCallBack={handleIsOpenId}
                round={itemActivated?.round!}
                activatedUuid={altSelectedData?.Main_exercise.data?.attributes.uuid ?? itemActivated?.exercise?.Main_exercise.data?.attributes.uuid as string}
              />
              {itemActivated?.altExercise?.map((item) => {
                const round = itemActivated.round
                if (
                  item.Main_exercise.data?.attributes.uuid ===
                  altSelectedData?.Main_exercise.data?.attributes.uuid
                )
                  return (
                    <ItemAccordion2Actions
                      key={item.id}
                      alternative={item}
                      onCallBack={handleIsOpenId}
                      round={round!}
                      activatedUuid={altSelectedData?.Main_exercise.data?.attributes.uuid ?? itemActivated?.exercise?.Main_exercise.data?.attributes.uuid as string}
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
          title={<Text.H3Bold textAlign="center">{stagesData.generalData?.Name}</Text.H3Bold>}
        />
        <Box p={20}>
          <Text>
            Seleciona um exercício para substituir o{' '}
            {itemActivated?.exercise?.Main_exercise.data?.attributes.Name}
          </Text>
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
            <ItemAccordion2Actions
              key={'main'}
              alternative={{ ...itemActivated?.exercise!, is_selected: !altSelectedData }}
              onCallBack={handleIsOpenId}
              round={itemActivated?.round!}
              activatedUuid={altSelectedData?.Main_exercise.data?.attributes.uuid ?? itemActivated?.exercise?.Main_exercise.data?.attributes.uuid as string}
            />
            {itemActivated?.altExercise?.map((item) => {
              const round = itemActivated.round
              if (
                item.Main_exercise.data?.attributes.uuid ===
                altSelectedData?.Main_exercise.data?.attributes.uuid
              )
                return (
                  <ItemAccordion2Actions
                    key={item.id}
                    alternative={item}
                    onCallBack={handleIsOpenId}
                    round={round!}
                    activatedUuid={altSelectedData?.Main_exercise.data?.attributes.uuid ?? itemActivated?.exercise?.Main_exercise.data?.attributes.uuid as string}
                  />
                )
            })}
          </Box>
        </Box>
      </Box>
    </StandardView>
  )
}
