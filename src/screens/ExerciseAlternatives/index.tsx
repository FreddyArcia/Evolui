import { useColorScheme } from '@Evolui/contexts'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { router, useRouter } from 'expo-router'
import React, { useContext, useState } from 'react'
import { Accordion, TrainingList } from '../Training/components'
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
import useTrainingData from '../TrainingPlayer/hook/useTrainingData'
import { ItemAccordion } from '../Training/components/Accordion/ItemAccordion'
import { ItemAccordionV2 } from '../Training/components/Accordion/ItemAccordionV2'
const itemOpenInt = { roundId: 0, alternativeId: 0, exerciseId: 0, category: '' }
// exercise-alternatives.tsx
export const ExerciseAlternativesScreen = () => {
  const { colorScheme } = useColorScheme()
  const { trainingData, setTrainingData } = useContext(TrainingContext)
  const { itemActivated } = useTrainingData(trainingData)
  const [activatedId, setActivatedId] = useState(0)

  const handleIsOpenId = (id: number) => {
    setActivatedId(id)
    console.log('handleIsOpenId', id)
  }
  const { back } = useRouter()
  const handleSelected = () => {
    back()
  }
  return (
    <StandardView
      cta={
        <Box width={'100%'}>
          {activatedId > 0 && (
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
              return <ItemAccordionV2 key={item.id} alternative={item} onCallBack={handleIsOpenId} />
            })}
          </Box>
        </Box>
      </Box>
    </StandardView>
  )
}
