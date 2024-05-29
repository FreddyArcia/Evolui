import { Box, Text } from '@Evolui/design-system'
import { MusclesT, TrainingData } from '@Evolui/api/training/typeV2'

export const Muscles = (data: TrainingData) => {

  return (
    <Box>
      <Box
        flexWrap="wrap"
        justifyContent="center"
        alignItems="center"
        flexDirection="row"
        style={{ gap: 16 }}
        px={12}
      >
        {data?.muscles.map((muscle: MusclesT) => {
          return (
            <Box
              key={muscle.id}
              style={{ backgroundColor: '#ffffff' }}
              borderRadius={50}
              width={'auto'}
              px={12}
              py={4}
            >
              <Text.Body lineHeight="sm" textAlign="center">
                {muscle.name}
              </Text.Body>
            </Box>
          )
        })}
      </Box>
    </Box>
  )
}
