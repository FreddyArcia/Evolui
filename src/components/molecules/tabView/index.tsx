import { View } from 'react-native'
import { Box } from '@Evolui/design-system'
import { TabViewBody } from './components/tabViewBody'
import { TabViewHeader } from './components/tabViewHeader'
import { useState } from 'react'

type TabViewData = {
  title: string
  content: React.ReactNode
}

interface TabViewMoleculeProps {
  data: Array<TabViewData>
  step?: number
  setStep?: React.Dispatch<React.SetStateAction<number>>
}

export const TabViewMolecule = ({ data }: TabViewMoleculeProps) => {
  const [step, setStep] = useState(0)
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
