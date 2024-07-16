import { RectButton } from 'react-native-gesture-handler'
import { useColorScheme } from '@Evolui/contexts'
import { Text } from '@Evolui/design-system'
import { styles } from './styles'
import { ButtonAtomProps } from './type'

export const ButtonAtom = ({
  style,
  children,
  variant,
  onPress,
  onLongPressCallBack,
}: ButtonAtomProps) => {
  const { colorScheme } = useColorScheme()
  return (
    <RectButton
      style={[
        styles(colorScheme).btnGeneralStyle,
        styles(colorScheme)[variant ?? 'primary'],
        style,
      ]}
      onPress={onPress}
      onLongPress={onLongPressCallBack}
    >
      <Text.BodyBold style={[styles(colorScheme)[variant ?? 'primary'], styles(colorScheme).text]}>
        {children}
      </Text.BodyBold>
    </RectButton>
  )
}
