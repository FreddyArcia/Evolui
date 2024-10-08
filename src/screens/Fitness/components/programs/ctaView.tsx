import { ButtonAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { Absolute, Box, GradientBox, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { Dimensions } from 'react-native'

export const CtaView = ({
  onCallBack,
  programSelected,
}: {
  onCallBack: () => void
  programSelected: boolean
}) => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
  return (
    <>
      <Box p={16} zIndex={2}>
        <ButtonAtom onPress={onCallBack}>
          {programSelected ? 'Iniciar programa' : 'Ver programa'}
        </ButtonAtom>
      </Box>
      <Absolute zIndex={1} bottom={-10} left={0} height={height - (height - 80)} width={'100%'}>
        <GradientBox
          height={'100%'}
          width={'100%'}
          colors={[
            addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg'), 'transparent'),
            addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg'), 90),
          ]}
        />
      </Absolute>
    </>
  )
}
