import { Box, Column, Row, Text, switchColor, themeColors } from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'
import { TabViewMolecule } from '@Evolui/components/molecules/tabView'
import { useState } from 'react'
import { Programs } from './Programs'
import { Challenges } from './Challenges'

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
  const [step, setStep] = useState(0) // 0 is the first item
  return (
    <Box>
      <Box p={20} style={{ gap: 32 }}>
        <Text.H3Bold>Visão geral</Text.H3Bold>
        <Box style={[styles(colorScheme).card, { height: 125 }]}>
          <Row p={16} style={{ gap: 16 }} alignItems="stretch">
            <Column flex={1}>
              <Text.CaptionBold>Passos</Text.CaptionBold>
            </Column>
            <Column width={1} justifyContent='center' height={'100%'} backgroundColor={themeColors.gray[700]}>
              <Box style={{ width: 1, height: '50%', backgroundColor: themeColors.gray[400] }} />
            </Column>
            <Column flex={1}>
              <Text.CaptionBold>Água</Text.CaptionBold>
            </Column>
          </Row>
        </Box>

        <Row style={{ gap: 16 }} alignItems="stretch">
          <Column style={{ gap: 16, flex: 1, height: 'auto' }}>
            <Box style={[styles(colorScheme).card, { minHeight: 125 }]} />
            <Box style={[styles(colorScheme).card, { minHeight: 125 }]} />
          </Column>

          <Column style={{ gap: 16, flex: 1, height: 'auto' }}>
            <Box style={[styles(colorScheme).card, { minHeight: 266 }]} />
          </Column>
        </Row>
      </Box>
      <Box py={20} style={{ gap: 32 }}>
        <TabViewMolecule step={step} setStep={setStep} data={tabViewData} />
      </Box>
    </Box>
  )
}
