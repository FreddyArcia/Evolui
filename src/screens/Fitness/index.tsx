import { useState } from 'react'
import { ScrollView, RefreshControl } from 'react-native'
import { useColorScheme } from '@Evolui/contexts'
import { useFitnessScreen } from './hooks/useFitnessScreen'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { Box, Row, Text, switchColor } from '@Evolui/design-system'
import { FitnessHeader } from './components/Header'
import { TabViewMolecule } from '@Evolui/components/molecules/tabView'
import { ButtonAtom } from '@Evolui/components/atoms'
import { TrainerSlider } from './components/trainers/trainerSlider'

export const FitnessScreen = () => {
  const { step, setStep, tabViewData, refreshing, refreshData } = useFitnessScreen()
  const { colorScheme } = useColorScheme()

  return (
    <StandardView
      withBottomBar
      refreshing={refreshing}
      onRefresh={refreshData}
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <FitnessHeader />
      <Box py={24} style={{ gap: 32 }}>
        <TabViewMolecule step={step} setStep={setStep} data={tabViewData} />
      </Box>
      <Row px={16} justifyContent="space-between" alignItems="center">
        <Text.H4Bold>Treinadoras</Text.H4Bold>
        <ButtonAtom variant="link" styleText={{ color: '#ABABA9', padding: 8 }}>
          Ver mais
        </ButtonAtom>
      </Row>
      <TrainerSlider
        data={[
          { id: 1 },
          { id: 2 },
          { id: 3 },
          { id: 4 },
          { id: 5 },
          { id: 6 },
          { id: 7 },
          { id: 8 },
          { id: 9 },
          { id: 10 },
        ]}
      />
    </StandardView>
  )
}
