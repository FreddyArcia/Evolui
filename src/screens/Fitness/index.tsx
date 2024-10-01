import { useColorScheme } from '@Evolui/contexts'
import { useFitnessScreen } from './hooks/useFitnessScreen'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { Box, Text, switchColor } from '@Evolui/design-system'
import { FitnessHeader } from './components/Header'
import { TabViewMolecule } from '@Evolui/components/molecules/tabView'

export const FitnessScreen = () => {
  const { step, setStep, tabViewData } = useFitnessScreen()
  const { colorScheme } = useColorScheme()
  return (
    <StandardView
      withBottomBar
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <FitnessHeader />
      <Box py={20} style={{ gap: 32 }}>
        <TabViewMolecule step={step} setStep={setStep} data={tabViewData} />
      </Box>
      <Text>Esto es un test de freddy</Text>
    </StandardView>
  )
}
