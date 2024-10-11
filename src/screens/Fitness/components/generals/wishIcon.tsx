import { useColorScheme } from '@Evolui/contexts'
import { Absolute, Box, Icon, Pressable, switchColor } from '@Evolui/design-system'

export const WishIcon = ({wished, onCallBack}: { wished: boolean; onCallBack: () => void }) => {
  const { colorScheme } = useColorScheme()

  return (
    <Absolute
      right={0}
      top={0}
      alignItems="flex-end"
      justifyContent="flex-start"
      style={{
        zIndex: 2,
      }}
    >
      <Pressable
        onPress={onCallBack}
        p={8}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box
          borderRadius={60}
          alignItems="center"
          justifyContent="center"
          style={{
            backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
            width: 36,
            height: 36,
          }}
        >
          <Icon
            name={wished ? 'heart-fill' : 'heart-line'}
            size={20}
            color={switchColor(colorScheme, 'btn_secondary_text')}
          />
        </Box>
      </Pressable>
    </Absolute>
  )
}
