import { Box, Text } from '@Evolui/design-system'
import { useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { StyleSheet } from 'react-native'

export const AboutTrainer = ({ children }: { children: string | null }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleToggle = () => {
    setIsExpanded(!isExpanded)
  }

  if(!children) {
    return;
  }
  
  return (
    <Box p={16}>
      <Text.H2Bold>Sobre</Text.H2Bold>
      <Text.Body
        style={isExpanded ? styles.expandedText : styles.collapsedText}
        ellipsizeMode="tail"
        numberOfLines={isExpanded ? undefined : 2}
      >
        {children}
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
