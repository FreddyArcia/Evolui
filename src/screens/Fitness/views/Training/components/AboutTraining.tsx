import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { Box, Text } from '@Evolui/design-system'
import { useState } from 'react'
import { StyleSheet, TouchableOpacity } from 'react-native'

export const AboutTraining = (data: TrainingIsolatedPopulate) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const handleToggle = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <Box width={'100%'} style={{ gap: 4 }} px={16}>
      <Text.H4Bold>Sobre</Text.H4Bold>
      <Text.Body
        ellipsizeMode="tail"
        numberOfLines={isExpanded ? undefined : 2}
        style={isExpanded ? styles.expandedText : styles.collapsedText}
      >
        {data.attributes.Description}
      </Text.Body>
      <TouchableOpacity onPress={handleToggle}>
        <Text style={{ marginTop: 8, color: '#AFABA4' }}>
          {isExpanded ? 'Ver menos' : 'Ver mais'}
        </Text>
      </TouchableOpacity>
    </Box>
  )
}
const styles = StyleSheet.create({
  expandedText: {},
  collapsedText: {
    maxHeight: 45,
    overflow: 'hidden',
  },
})
