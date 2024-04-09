import { Box, Button, Icon, Text } from '@Evolui/design-system'
import { testImg } from '@Evolui/constants'
import { Image } from 'react-native'
import { Dispatch, SetStateAction, useMemo } from 'react'

export const ItemAccordion = ({
  id,
  accorfionState,
  setAccorfionState,
}: {
  id: number
  accorfionState: number
  setAccorfionState: Dispatch<SetStateAction<number>>
}) => {
  const open = useMemo(() => {
    return accorfionState === id
  }, [accorfionState])
  return (
    <Box
      px={6}
      style={{ borderColor: '#B3B3B3', borderStyle: 'solid', borderBottomWidth: !open ? 1 : 0 }}
    >
      <Button
        variant="Link"
        size="sm"
        onPress={() => {
          if (open) {
            setAccorfionState(0)
          } else {
            setAccorfionState(id)
          }
        }}
      >
        <Box
          flexDirection="row"
          alignItems="center"
          style={{ gap: 8 }}
          justifyContent="space-between"
          width={'100%'}
        >
          <Box flexDirection="row" alignItems="center" style={{ gap: 8, flex: 2 }}>
            <Box
              borderRadius={100}
              width={75}
              height={75}
              overflow="hidden"
              style={{ flex: 1, minWidth: 75, maxWidth: 75 }}
            >
              <Image
                resizeMethod="resize"
                resizeMode="cover"
                source={testImg}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Box>
            <Box style={{ flex: 1 }}>
              <Text.Body>Título do exercício</Text.Body>
              <Text.Caption>2 sets</Text.Caption>
              <Text.Caption>30 vezes (15 de cada lado)</Text.Caption>
            </Box>
          </Box>
          <Box
            style={{ gap: 8, flex: 1, minWidth: 30, maxWidth: 30 }}
            alignItems="flex-end"
            justifyContent="center"
          >
            <Icon name="arrow-down-s-line" size={20} />
          </Box>
        </Box>
      </Button>
      {open && (
        <Box width={'100%'} height={320}>
          <Image
            resizeMethod="resize"
            resizeMode="cover"
            source={testImg}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Box>
      )}
    </Box>
  )
}
