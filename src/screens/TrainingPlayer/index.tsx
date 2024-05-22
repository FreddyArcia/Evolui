import { useColorScheme } from '@Evolui/contexts'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { useContext, useMemo, useState } from 'react'
import { Box, Center, GradientBox, Loader, Spacer, Text, switchColor } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { LandingHeader } from '@Evolui/components'
import { ActionsPlayer } from './components/ActionsPlayer'
import { ItemList } from '@Evolui/components/atoms/ItemList'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { TrainingStageType } from '@Evolui/api/training/type'
import { AccordionList } from '../Training/components'

export const TrainingPlayerScreen = () => {
  const { colorScheme } = useColorScheme()
  const { trainingData, setTrainingData } = useContext(TrainingContext)
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)

  const warm_ups = useMemo(
    () => trainingData.activeTraining?.training_stages?.warm_ups,
    [trainingData]
  )

  const trainings = useMemo(
    () => trainingData.activeTraining?.training_stages?.trainings,
    [trainingData]
  )

  const stretchings = useMemo(
    () => trainingData.activeTraining?.training_stages?.stretchings,
    [trainingData]
  )

  if (!trainingData) {
    return (
      <Center height={'100%'}>
        <Box flexDirection="row" alignItems="center" style={{ gap: 16 }}>
          <Loader type="circle" />
        </Box>
      </Center>
    )
  }

  return (
    <StandardView cta={<ActionsPlayer />} topColor='body_secondary_bg'>
      <Box backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}>
        <LandingHeader title={<Text.H2Bold textAlign="center">Semana 2 Día 1</Text.H2Bold>} />
        <Box>
          <Box p={20} flexDirection="row" justifyContent="center" style={{ display: 'flex' }}>
            <Box style={{ flex: 1 }}>
              <Text>
                Exercício 1/
                {Number(warm_ups?.length) + Number(trainings?.length) + Number(stretchings?.length)}
              </Text>
            </Box>
            <Box style={{ flex: 1 }} justifyContent="flex-end">
              <Text textAlign="right">00:00</Text>
            </Box>
          </Box>
          <Box>
            <AccordionList title="Aquecimento" data={warm_ups!} />
            <AccordionList data={trainings!} title="Treino" />
            <AccordionList title="Alongamentos" data={stretchings!} />
          </Box>
        </Box>
        <GradientBox
          colors={[
            switchColor(colorScheme, 'body_secondary_bg'),
            switchColor(colorScheme, 'body_primary_bg'),
          ]}
        >
          <Spacer y={174} />
        </GradientBox>
      </Box>
    </StandardView>
  )
}
