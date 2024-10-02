import { ButtonAtom } from '@Evolui/components/atoms'
import { Box, Row, Text } from '@Evolui/design-system'

export const FilterGrupTags = ({
  title,
  data,
  onPress,
  currentValue,
}: {
  currentValue: string
  title: string
  onPress: (value: string) => void
  data: {
    option: string
    value: string
  }[]
}) => {
  return (
    <Box>
      <Box>
        <Text.H4Bold>{title}</Text.H4Bold>
      </Box>
      <Row style={{ gap: 8 }} flexWrap="wrap" justifyContent="space-between">
        {data.map((item, index) => (
          <ButtonAtom
            key={index + 1}
            isFocus={currentValue === item.value}
            variant="secondary"
            style={{ width: '48.55%' }}
            onPress={() => onPress(item.value)}
          >
            {item.option}
          </ButtonAtom>
        ))}
      </Row>
    </Box>
  )
}
