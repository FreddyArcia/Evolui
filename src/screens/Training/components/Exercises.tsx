import { Box, Text } from '@Evolui/design-system'
import { TrainingData } from '@Evolui/api/training/type'
import { Platform, Switch } from 'react-native'
import { useState } from 'react'

export const Exercises = (data: TrainingData) => {
  const isWeb = Platform.OS === 'web'
  const [stateSwitch, setStateSwitch] = useState(true)
  const [stateSwitch2, setStateSwitch2] = useState(false)

  return (
    <Box px={6} py={8} width={'100%'} style={{ gap: 16 }}>
      <Box style={{ gap: 8 }}>
        <Text.H5Bold>Exercícios</Text.H5Bold>
      </Box>
      <Box style={{ gap: 8 }}>
        <Box flexDirection='row' alignItems='center' justifyContent='space-between'>
          <Box style={{ gap: 8 }}>
            <Text.Body>Incluir aquecimento</Text.Body>
          </Box>
          <Box>
            <Switch
              value={stateSwitch}
              {...(isWeb
                ? {
                    onValueChange: () =>
                      setStateSwitch(!stateSwitch),
                  }
                : {
                    onChange: () =>
                    setStateSwitch(!stateSwitch),
                  })}
            />
          </Box>
        </Box>
        <Box flexDirection='row' alignItems='center' justifyContent='space-between'>
          <Box style={{ gap: 8 }}>
            <Text.Body>Incluir alongamentos</Text.Body>
          </Box>
          <Box>
            <Switch
              value={stateSwitch2}
              {...(isWeb
                ? {
                    onValueChange: () =>
                    setStateSwitch2(!stateSwitch2),
                  }
                : {
                    onChange: () =>
                    setStateSwitch2(!stateSwitch2),
                  })}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
