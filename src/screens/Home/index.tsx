import { useColorScheme } from '@Evolui/contexts'
import { Spacer, switchColor } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { Awards, CurrentTraining, HomeHeader, Overview, WeeklyPlan } from './components'
import CircleProgressLottie from '@Evolui/components/animations/CircleProgressLottie'

export const HomeScreen = () => {
  const { colorScheme } = useColorScheme()

  return (
    <StandardView
      withBottomBar
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >

      <HomeHeader />
      <WeeklyPlan />

      <CurrentTraining />
      <Overview />

      <Awards />

      <Spacer y={50} />
    </StandardView>
  )
}
