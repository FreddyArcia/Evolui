import { View } from 'react-native'
import { Box } from '@Evolui/design-system'
import { TabViewBody } from './components/tabViewBody'
import { TabViewHeader } from './components/tabViewHeader'

type TabViewData = {
  title: string
  content: React.ReactNode
}

interface TabViewMoleculeProps {
  step: number
  data: Array<TabViewData>
  setStep: React.Dispatch<React.SetStateAction<number>>
}

export const TabViewMolecule = ({ data, step, setStep }: TabViewMoleculeProps) => {
  return (
    <View style={{ gap: 16 }}>
      <Box px={16}>
        <TabViewHeader step={step} setStep={setStep} data={data} />
      </Box>
      <Box>
        <TabViewBody step={step} data={data} />
      </Box>
    </View>
  )
}
