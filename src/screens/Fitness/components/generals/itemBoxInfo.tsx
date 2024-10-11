import { useColorScheme } from '@Evolui/contexts'
import { Box, Text, switchColor } from '@Evolui/design-system'

export const ItemBoxInfo = ({ title, time, weeks }: { title: string; time?: string; weeks?: string }) => {
  const { colorScheme } = useColorScheme()

  return (
    <Box
      flex={1}
      alignItems="flex-start"
      justifyContent="flex-end"
      style={{
        gap: 4,
        padding: 8,
      }}
    >
      <Text.CaptionBold color={switchColor(colorScheme, 'body_contrast_text')}>
        {title}
      </Text.CaptionBold>
      <Box
        style={{
          width: 'auto',
          borderRadius: 16,
          paddingVertical: 3,
          paddingBottom: 1,
          paddingHorizontal: 10,
          backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
        }}
      >
        {time && (
          <Text.SmallBold color={switchColor(colorScheme, 'body_secondary_text')}>
            {time} min
          </Text.SmallBold>
        )}
        {weeks && (
          <Text.SmallBold color={switchColor(colorScheme, 'body_secondary_text')}>
            {weeks} semanas
          </Text.SmallBold>
        )}
      </Box>
    </Box>
  )
}
