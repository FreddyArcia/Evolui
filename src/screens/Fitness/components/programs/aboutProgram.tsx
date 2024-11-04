import { Box, Text } from '@Evolui/design-system'
import { useEffect, useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { StyleSheet } from 'react-native'

export const AboutProgram = ({
  description,
  programSelected,
}: {
  description: string
  programSelected: boolean
}) => {
  const [isExpanded, setIsExpanded] = useState(programSelected)

  const handleToggle = () => {
    setIsExpanded(!isExpanded)
  }

  useEffect(() => setIsExpanded(programSelected), [programSelected])
  return (
    <Box p={16}>
      <Text.H2Bold>Sobre</Text.H2Bold>
      <Text.Body
        style={isExpanded ? styles.expandedText : styles.collapsedText}
        ellipsizeMode="tail"
        numberOfLines={isExpanded ? undefined : 2}
      >
        {description}
      </Text.Body>
      {!programSelected && (
        <TouchableOpacity onPress={handleToggle}>
          <Text style={{ marginTop: 8, color: '#AFABA4' }}>{isExpanded ? 'Ver menos' : 'Ver mais'}</Text>
        </TouchableOpacity>
      )}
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
