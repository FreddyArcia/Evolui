import { Box, Column, Row, Text } from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'
import { Image } from 'react-native'
import { imgBurnDe7Dias, imgChefe, imgJournalMaster } from '@Evolui/constants'

export const Awards = () => {
  const { colorScheme } = useColorScheme()

  return (
    <Box p={20} style={{ gap: 32 }}>
      <Text.H3Bold>Conquistas</Text.H3Bold>
      <Row style={{ gap: 16 }} alignItems="stretch">
        <Column style={{ gap: 16, flex: 1, height: 'auto' }}>
          <Box alignItems='center' style={{ gap: 8}}>
            <Image
              resizeMethod="resize"
              resizeMode='contain'
              source={imgBurnDe7Dias}
              style={{ width: '100%' }}
            />
            <Text.Small>Burn de 7 dias</Text.Small>
          </Box>
        </Column>
        <Column style={{ gap: 16, flex: 1, height: 'auto' }}>
          <Box alignItems='center' style={{ gap: 8}}>
            <Image
              resizeMethod="resize"
              resizeMode='contain'
              source={imgJournalMaster}
              style={{ width: '100%' }}
            />
            <Text.Small>Journal master</Text.Small>
          </Box>
        </Column>
        <Column style={{ gap: 16, flex: 1, height: 'auto' }}>
          <Box alignItems='center' style={{ gap: 8}}>
            <Image
              resizeMethod="resize"
              resizeMode='contain'
              source={imgChefe}
              style={{ width: '100%' }}
            />
            <Text.Small>Chefe</Text.Small>
          </Box>
        </Column>
      </Row>
    </Box>
  )
}
