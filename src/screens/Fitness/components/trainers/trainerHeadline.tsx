import { Box, Row, Text, switchColor } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { TrainerPopulate } from '@Evolui/api/strapi/trainers/type'
import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'

export const TrainerHeadline = (data: TrainerPopulate) => {
  const { colorScheme } = useColorScheme()
  const { attributes } = data
  const { name, InstagramTag } = attributes

  return (
    <Box px={16} pt={24} width={'100%'} style={{ gap: 4 }}>
      <Text.H2Bold>
        {name
          .split(' ')
          .map((w, inx) => (inx < 2 ? w : ''))
          .join(' ')}
      </Text.H2Bold>
      {InstagramTag && (
        <Row>
          <ButtonAtom
            onPress={() => {}}
            variant="secondary"
            style={{
              padding: 0,
              paddingHorizontal: 16,
              height: 28,
              minWidth: 28,
              borderRadius: 14,
              backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
              borderColor: switchColor(colorScheme, 'body_primary_bg'),
            }}
          >
            <Row style={{ gap: 8 }} alignItems="center">
              <IconAtom
                name="instagram"
                color={switchColor(colorScheme, 'body_primary_text')}
                size={15}
              />
              <Text>{InstagramTag}</Text>
            </Row>
          </ButtonAtom>
        </Row>
      )}
    </Box>
  )
}
