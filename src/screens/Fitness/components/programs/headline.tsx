import { Box, Text } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'

export const Headline = (data: ProgramPopulate) => {
  const { colorScheme } = useColorScheme()
  const { attributes } = data
  const { Name, createdBy } = attributes

  return (
    <Box px={16} pt={24} width={'100%'} style={{ gap: 4 }}>
      <Text.H2Bold>{Name}</Text.H2Bold>
      <Text.Body>
        {createdBy.firstname} {createdBy.lastname}
      </Text.Body>
    </Box>
  )
}
