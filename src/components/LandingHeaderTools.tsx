import { useColorScheme } from '@Evolui/contexts'
import { Box, Button, Icon, Pressable, switchColor } from '@Evolui/design-system'
import { HandleOffLineModeData } from '@Evolui/screens/Training/utils'

export function LandingHeaderTools({
  id,
  offLineMode,
  onCallBack,
}: Readonly<{
  id: number
  offLineMode?: boolean
  onCallBack?: (data: HandleOffLineModeData) => void
}>) {
  const { colorScheme } = useColorScheme()
  return (
    <Box flexDirection="row" justifyContent="flex-end" style={{ gap: 16 }}>
      {offLineMode ? (
        <Pressable
          onPress={() => {
            onCallBack && onCallBack({ action: 'offLineMode', id: id })
          }}
        >
          <Box
            p={8}
            borderRadius={60}
            style={{
              backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
            }}
          >
            <Icon
              name="download-2-line"
              size={20}
              color={switchColor(colorScheme, 'btn_secondary_text')}
            />
          </Box>
        </Pressable>
      ) : (
        <Pressable
          onPress={() => {
            onCallBack && onCallBack({ action: 'onLineMode', id: id })
          }}
        >
          <Box
            p={8}
            borderRadius={60}
            style={{
              backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
            }}
          >
            <Icon
              name="delete-bin-line"
              size={20}
              color={switchColor(colorScheme, 'btn_secondary_text')}
            />
          </Box>
        </Pressable>
      )}
    </Box>
  )
}
