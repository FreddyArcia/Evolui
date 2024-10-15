import { LandingHeader } from '@Evolui/components'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { Box, Column, Icon, Row, Spacer, switchColor, Text } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { useEffect } from 'react'

export const RercordDetailsView = ({ exercise_uuid }: { exercise_uuid: string }) => {
  const { colorScheme } = useColorScheme()

  useEffect(() => {
    console.log('[exercise_uuid]', exercise_uuid)
  }, [exercise_uuid])

  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader
        bkIcon={false}
        title={<Text.H3Bold textAlign="center">Tipo de exercício</Text.H3Bold>}
      />
      <Spacer y={8} />
      <Box p={16} style={{ gap: 16 }}>
        <Box
          p={12}
          px={16}
          style={{
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderRadius: 12,
          }}
        >
          <Row
            justifyContent="space-between"
            alignItems="center"
            style={{ flexWrap: 'wrap', gap: 8 }}
          >
            <Column>
              <Text.Body>30 Kg</Text.Body>
            </Column>
            <Column>
              <Text.Body>x1 reps</Text.Body>
            </Column>
            <Column style={{ width: '100%' }}>
              <Text.Caption style={{ color: '#94908A' }}>01/02/2025</Text.Caption>
            </Column>
          </Row>
        </Box>

        <Box
          p={12}
          px={16}
          style={{
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderRadius: 12,
          }}
        >
          <Row
            justifyContent="space-between"
            alignItems="center"
            style={{ flexWrap: 'wrap', gap: 8 }}
          >
            <Column>
              <Text.Body>15 Kg</Text.Body>
            </Column>
            <Column>
              <Text.Body>x2 reps</Text.Body>
            </Column>
            <Column style={{ width: '100%' }}>
              <Text.Caption style={{ color: '#94908A' }}>02/01/2025</Text.Caption>
            </Column>
          </Row>
        </Box>

        <Box
          p={12}
          px={16}
          style={{
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderRadius: 12,
          }}
        >
          <Row
            justifyContent="space-between"
            alignItems="center"
            style={{ flexWrap: 'wrap', gap: 8 }}
          >
            <Column>
              <Text.Body>11 Kg</Text.Body>
            </Column>
            <Column>
              <Text.Body>x3 reps</Text.Body>
            </Column>
            <Column style={{ width: '100%' }}>
              <Text.Caption style={{ color: '#94908A' }}>05/01/2025</Text.Caption>
            </Column>
          </Row>
        </Box>

        <Box
          p={12}
          px={16}
          style={{
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderRadius: 12,
          }}
        >
          <Row
            justifyContent="space-between"
            alignItems="center"
            style={{ flexWrap: 'wrap', gap: 8 }}
          >
            <Column>
              <Text.Body>25 Kg</Text.Body>
            </Column>
            <Column>
              <Text.Body>x4 reps</Text.Body>
            </Column>
            <Column style={{ width: '100%' }}>
              <Text.Caption style={{ color: '#94908A' }}>03/01/2025</Text.Caption>
            </Column>
          </Row>
        </Box>
      </Box>
    </StandardView>
  )
}
