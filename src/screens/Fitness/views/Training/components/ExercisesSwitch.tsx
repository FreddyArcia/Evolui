import { Box, Text, switchColor } from '@Evolui/design-system'
import { Platform, Switch } from 'react-native'
import { useMemo, useState } from 'react'
import { useColorScheme } from '@Evolui/contexts'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'

export const ExercisesSwitch = ({
  data,
  onCallback,
}: {
  data: TrainingIsolatedPopulate
  onCallback: (title: 'warm_ups' | 'stretchings' | 'trainings', status: boolean) => void
}) => {
  const isWeb = Platform.OS === 'web'
  const [warmUp, setWarmUp] = useState(true)
  const [stretching, setStretching] = useState(true)
  const { colorScheme } = useColorScheme()

  if (!data.attributes) {
    return
  }

  const hasStretchings: boolean | undefined = useMemo(() => !!data.attributes.stretche.data, [data])
  const hasWarmUps: boolean | undefined = useMemo(() => !!data.attributes.warm_up.data, [data])

  if (!hasStretchings && !hasWarmUps) {
    return
  }

  return (
    <Box>
      <Box px={16} width={'100%'} style={{ gap: 16 }}>
        <Text.H4Bold>Exercícios</Text.H4Bold>
        <Box style={{ gap: 0 }}>
          {hasWarmUps && (
            <Box flexDirection="row" alignItems="center" justifyContent="space-between">
              <Text.Body>Incluir aquecimento</Text.Body>
              <Switch
                thumbColor={
                  warmUp
                    ? switchColor(colorScheme, 'body_primary_bg')
                    : switchColor(colorScheme, 'body_secondary_bg')
                }
                trackColor={{
                  false: switchColor(colorScheme, 'body_secondary_bg'),
                  true: '#34C759',
                }}
                value={warmUp}
                onChange={() => {
                  setWarmUp(!warmUp)
                  onCallback('warm_ups', !warmUp)
                }}
              />
            </Box>
          )}
          {hasStretchings && (
            <Box flexDirection="row" alignItems="center" justifyContent="space-between">
              <Text.Body>Incluir alongamentos</Text.Body>
              <Switch
                thumbColor={
                  stretching
                    ? switchColor(colorScheme, 'body_primary_bg')
                    : switchColor(colorScheme, 'body_secondary_bg')
                }
                trackColor={{
                  false: switchColor(colorScheme, 'body_secondary_bg'),
                  true: '#34C759',
                }}
                value={stretching}
                onChange={() => {
                  setStretching(!stretching)
                  onCallback('stretchings', !stretching)
                }}
              />
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  )
}
