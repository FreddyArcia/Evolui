import { useColorScheme } from '@Evolui/contexts'
import { Box, Button, Icon, addAlphaToColor, switchColor, themeColors } from '@Evolui/design-system'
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
    <Box flexDirection="row" style={{ gap: 16 }}>
      {offLineMode ? (
        <Button.Secondary
          onPress={() => {
            onCallBack && onCallBack({ action: 'offLineMode', id: id })
          }}
          variant="Link"
          size="sm"
          borderRadius={60}
          width={'auto'}
          style={{
            backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
          }}
        >
          <Icon
            name="download-2-line"
            size={20}
            color={switchColor(colorScheme, 'btn_secondary_text')}
          />
        </Button.Secondary>
      ) : (
        <Button.Secondary
          onPress={() => {
            onCallBack && onCallBack({ action: 'onLineMode', id: id })
          }}
          variant="Link"
          size="sm"
          borderRadius={60}
          width={'auto'}
          style={{
            backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
          }}
        >
          <Icon
            name="delete-bin-line"
            size={20}
            color={switchColor(colorScheme, 'btn_secondary_text')}
          />
        </Button.Secondary>
      )}
    </Box>
  )
}
