import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useColorScheme } from '@Evolui/contexts'
import { LandingHeader } from '@Evolui/components'
import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { Box, Icon, Text, switchColor } from '@Evolui/design-system'

export const WeeklyPlanScreen = () => {
  const { colorScheme } = useColorScheme()
  const { goToHomeViews } = useNavigateTo()

  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <Box style={{ gap: 36 }}>
        <LandingHeader
          title={<Text.H1Bold textAlign="center">Plano</Text.H1Bold>}
          tools={
            <ButtonAtom variant="icon" onPress={() => goToHomeViews('weeklyPlan', 'weeklyPlanCalendar')}>
              <Icon name="calendar-line" size={24} />
            </ButtonAtom>
          }
        />
      </Box>
    </StandardView>
  )
}
