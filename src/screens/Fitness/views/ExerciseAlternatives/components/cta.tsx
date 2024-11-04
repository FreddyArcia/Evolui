import { ButtonAtom } from '@Evolui/components/atoms/button'
import { useColorScheme } from '@Evolui/contexts'
import { Absolute, Box, GradientBox, addAlphaToColor, switchColor } from '@Evolui/design-system'

export const Cta = ({
  handleSelected,
  activatedId,
}: {
  handleSelected: () => void
  activatedId: number | null
}) => {
  const { colorScheme } = useColorScheme()
  return (
    <Box width={'100%'}>
      {activatedId && (
        <Box width={'100%'} px={20} mb={8} zIndex={1}>
          <ButtonAtom onPress={handleSelected} style={{ width: '100%' }}>
            Guardar
          </ButtonAtom>
        </Box>
      )}
      {/* <Absolute zIndex={0} bottom={-24} left={0} height={'120%'} width={'100%'}>
        <GradientBox
          height={'100%'}
          width={'100%'}
          colors={[
            addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 'transparent'),
            addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 90),
            addAlphaToColor(switchColor(colorScheme, 'body_primary_bg')),
          ]}
        />
      </Absolute> */}
    </Box>
  )
}
