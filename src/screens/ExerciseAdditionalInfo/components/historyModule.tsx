import { KeyboardAwareScrollView } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Spacer, Text, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { Dimensions, View } from 'react-native'
import { HISTORY } from '../testData'
import { TableRowStructure } from './tableRowStructure'

export const HistoryModule = () => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')

  return (
    <View style={[{ height: height - 230 }]}>
      <KeyboardAwareScrollView>
        <View style={{ gap: 32 }}>
          {HISTORY.map((item, hIndx) => (
            <Box key={hIndx + 1} style={{ paddingHorizontal: 20 }}>
              <Box
                style={{
                  gap: 8,
                  borderRadius: 12,
                  backgroundColor: addAlphaToColor(
                    switchColor(colorScheme, 'body_secondary_bg'),
                    50
                  ),
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                }}
              >
                <Box>
                  <Text.Body>{item.date}</Text.Body>
                </Box>
                <Box style={{ gap: 8 }}>
                  <TableRowStructure
                    columnsData={[<Text>Set</Text>, <Text>Carga</Text>, <Text>Repetições</Text>]}
                  />
                  {item.sets.map((set, sIndx) => (
                    <TableRowStructure
                      key={hIndx + 1 + sIndx + 1}
                      columnsData={[
                        <Text.Body>{sIndx}</Text.Body>,
                        <Text.Body>{set.size} Kg</Text.Body>,
                        <Text.Body>{set.repit}</Text.Body>,
                      ]}
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          ))}
          <Spacer y={0} />
        </View>
      </KeyboardAwareScrollView>
    </View>
  )
}
