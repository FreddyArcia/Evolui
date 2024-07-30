import { Absolute, GradientBox, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { styles } from './styles'
import { useColorScheme } from '@Evolui/contexts'

export const AbsoluteGradientBox = () => {
  const { colorScheme } = useColorScheme()

  return (
    <Absolute style={styles(colorScheme).absoluteGradientBox}>
      <GradientBox
        height={'100%'}
        width={'100%'}
        colors={[
          addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg'), 'transparent'),
          addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg')),
        ]}
      />
    </Absolute>
  )
}
