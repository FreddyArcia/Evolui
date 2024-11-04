import { Box, Column, Row, Text, themeColors } from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'
import { TabViewMolecule } from '@Evolui/components/molecules/tabView'
import { useState } from 'react'
import { Programs } from './Programs'
import { Challenges } from './Challenges'
import { TasksList } from './TasksList'
import { ObjectivesProgress } from './Objectives'
import { Menstruation } from './Menstruation'
import { FootStepsProgress } from './FootStepsProgress'
import { WaterProgress } from './WaterProgress'

const tabViewData = [
  {
    title: 'Programas',
    content: <Programs />,
  },
  {
    title: 'Desafios',
    content: <Challenges />,
  },
]

export const Overview = () => {
  const { colorScheme } = useColorScheme()
  const [step, setStep] = useState(0)

  return (
    <Box>
      <Box p={20} style={{ gap: 32 }}>
        <Text.H4Bold>Visão geral</Text.H4Bold>
        <Box style={[styles(colorScheme).card, { height: 125 }]}>
          <Row p={16} style={{ gap: 16 }} alignItems="stretch" height={'100%'}>
            <FootStepsProgress />
            <Column flex={1} maxWidth={1}>
              <Box style={{ width: 0.6, height: '100%', backgroundColor: themeColors.gray[400] }} />
            </Column>
            <WaterProgress />
          </Row>
        </Box>

        <Row style={{ gap: 16 }} alignItems="stretch">
          <Column style={{ gap: 16, flex: 1, height: 'auto' }}>
            <Menstruation />
            <ObjectivesProgress />
          </Column>

          <Column style={{ gap: 16, flex: 1, height: 'auto' }}>
            <TasksList />
          </Column>
        </Row>
      </Box>

      <Box py={20} style={{ gap: 32 }}>
        <TabViewMolecule step={step} setStep={setStep} data={tabViewData} />
      </Box>
    </Box>
  )
}
