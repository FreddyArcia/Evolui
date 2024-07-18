import { ButtonAtom } from '@Evolui/components/atoms/button'
import { useColorScheme } from '@Evolui/contexts'
import {
  Absolute,
  Box,
  GradientBox,
  addAlphaToColor,
  switchColor,
  Text,
  Icon,
} from '@Evolui/design-system'
import { useRouter } from 'expo-router'

export const Cta = ({handleAddItem}:{handleAddItem: () => void}) => {
  const { colorScheme } = useColorScheme()
  const { back } = useRouter()
  const handleIsOpenId = () => {
    back()
  }
  return (
    <Box width={'100%'}>
      <Box width={'100%'} px={20} mb={0} zIndex={1}>
        <ButtonAtom
          onPress={handleAddItem}
          style={{
            width: '100%',
            alignItems: 'center',
            borderRadius: 12,
            maxWidth: 200,
            margin: 'auto',
            backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
          }}
          variant="secondary"
        >
          <Box flexDirection='row' style={{gap: 8}}>
            <Icon style={{ margin: 0, padding: 0 }} name="add-fill" size={25} />
            <Text.Body>Adicionar set </Text.Body>
          </Box>
        </ButtonAtom>
      </Box>
      <Absolute zIndex={0} bottom={-24} left={0} height={'120%'} width={'100%'}>
        <GradientBox
          height={'100%'}
          width={'100%'}
          colors={[
            addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 'transparent'),
            addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 90),
            addAlphaToColor(switchColor(colorScheme, 'body_primary_bg')),
          ]}
        />
      </Absolute>
    </Box>
  )
}
