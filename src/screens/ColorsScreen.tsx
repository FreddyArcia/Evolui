import { ScrollView } from '@Evolui/design-system'
import { useScreenOptions, useTranslation } from '@Evolui/hooks'


export const ColorsScreen = (): JSX.Element => {
  const { t } = useTranslation()

  useScreenOptions({
    title: t('navigation.screen_titles.colors'),
  })

  return (
    <ScrollView flexGrow={1} p={4}>

    </ScrollView>
  )
}
