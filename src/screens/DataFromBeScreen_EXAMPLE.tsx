import { Center, Text, Box, Spacer } from '@Evolui/design-system'
import { useScreenOptions, useTranslation } from '@Evolui/hooks'

export const DataFromBeScreen_EXAMPLE = () => {
  const { t } = useTranslation()

  useScreenOptions({
    title: t('navigation.screen_titles.data_from_be_screen_example'),
  })

  return (
    <Box flex={1}>
      <Center flex={1}>
        <Text fontSize="xl">THIS IS EXAMPLE SCREEN</Text>
        <Text fontSize="xl">which contains data from backend</Text>
        <Spacer y="1" />
      </Center>
    </Box>
  )
}
