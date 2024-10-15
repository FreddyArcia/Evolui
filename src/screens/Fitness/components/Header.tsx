import { LandingHeader } from '@Evolui/components'
import { IconAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { LogoEvolui } from 'assets/icons/general/logoEvolui'
import { Pressable } from 'react-native'

export const FitnessHeader = () => {
  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()

  return (
    <LandingHeader
      isHome
      leftTools={
        <Pressable
          onPress={() => {
            goToFitnessViews({ subView: 'fitness', nestedView: 'records' })
          }}
          style={{
            padding: 8,
            borderRadius: 24,
          }}
        >
          <IconAtom
            name="medal-evolui"
            color={switchColor(colorScheme, 'body_primary_text')}
            size={24}
          />
        </Pressable>
      }
      title={<LogoEvolui color={switchColor(colorScheme, 'body_primary_text')} size={83} />}
    />
  )
}
