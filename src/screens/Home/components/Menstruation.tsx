import { Box, Column, Row, Text, switchColor, themeColors } from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'

export const Menstruation = () => {
  const { colorScheme } = useColorScheme()
  return (
    <Box p={16} style={[styles(colorScheme).card, { minHeight: 125, gap: 5 }]}>
      <Text.CaptionBold width={'100%'}>Menstruação</Text.CaptionBold>
      <Box style={{ gap: 4 }}>
        <Text.BodyBold>
          23º dia <Text.SmallBold style={{ color: themeColors.gray[500] }}>do ciclo</Text.SmallBold>
        </Text.BodyBold>
        <Row>
          <Column flex={1} alignItems="center">
            <Box
              style={[styles(colorScheme).menstruationIcon, styles(colorScheme).menstruationV1]}
            />
            <Text.SmallBold>22</Text.SmallBold>
          </Column>
          <Column flex={1} alignItems="center">
            <Box
              style={[styles(colorScheme).menstruationIcon, styles(colorScheme).menstruationV2]}
            />
            <Text.SmallBold style={{ color: switchColor(colorScheme, 'body_secondary_text') }}>
              23
            </Text.SmallBold>
          </Column>
          <Column flex={1} alignItems="center">
            <Box
              style={[styles(colorScheme).menstruationIcon, styles(colorScheme).menstruationV2]}
            />
            <Text.SmallBold style={{ color: switchColor(colorScheme, 'body_secondary_text') }}>
              24
            </Text.SmallBold>
          </Column>
          <Column flex={1} alignItems="center">
            <Box
              style={[styles(colorScheme).menstruationIcon, styles(colorScheme).menstruationV2]}
            />
            <Text.SmallBold style={{ color: switchColor(colorScheme, 'body_secondary_text') }}>
              25
            </Text.SmallBold>
          </Column>
          <Column flex={1} alignItems="center">
            <Box
              style={[styles(colorScheme).menstruationIcon, styles(colorScheme).menstruationV2]}
            />
            <Text.SmallBold style={{ color: switchColor(colorScheme, 'body_secondary_text') }}>
              26
            </Text.SmallBold>
          </Column>
          <Column flex={1} alignItems="center">
            <Box
              style={[styles(colorScheme).menstruationIcon, styles(colorScheme).menstruationV3]}
            />
            <Text.SmallBold style={{ color: switchColor(colorScheme, 'body_secondary_text') }}>
              27
            </Text.SmallBold>
          </Column>
          <Column flex={1} alignItems="center">
            <Box
              style={[styles(colorScheme).menstruationIcon, styles(colorScheme).menstruationV3]}
            />
            <Text.SmallBold style={{ color: switchColor(colorScheme, 'body_secondary_text') }}>
              28
            </Text.SmallBold>
          </Column>
        </Row>
      </Box>
    </Box>
  )
}
