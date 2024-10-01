import React from 'react'
import { Box } from '../components/Box'
import { Icon } from '../components/Icon'
import { Row } from '../components/Row'
import { Text } from '../components/Text'
import { Touchable } from '../components/Touchables/Touchable'

interface BottomSheetHeaderProps {
  title: string
  numberOfLines: number
  showCloseButton: boolean
  rigthIcon: React.ReactNode
  titleNode: React.ReactNode
  onClose: () => void
}

export const BottomSheetHeader = ({
  title,
  numberOfLines = undefined,
  showCloseButton,
  rigthIcon,
  onClose,
  titleNode,
}: Partial<BottomSheetHeaderProps>) => {
  if (!showCloseButton && !title) {
    return null
  }

  if (titleNode) {
    return (
      <Row alignItems="center" px={8} py={8} pt={12}>
        <Box flex={1} px={4}>
          <Text.Body
            style={{ textAlign: 'center' }}
            numberOfLines={numberOfLines}
            allowFontScaling={false}
          >
            {titleNode}
          </Text.Body>
        </Box>
      </Row>
    )
  }

  return (
    <Row alignItems="center" px={8} py={8} pt={12}>
      {showCloseButton && (
        <Touchable onPress={onClose} hitSlop={10} p={6} pl={8}>
          <Icon name="arrow-down-s-line" size={24} />
        </Touchable>
      )}
      <Box flex={1} px={4}>
        <Text.Body
          style={{ textAlign: 'center' }}
          numberOfLines={numberOfLines}
          allowFontScaling={false}
        >
          {title}
        </Text.Body>
      </Box>
      {showCloseButton && (
        <Box hitSlop={10} p={rigthIcon ? 0 : 6} pl={rigthIcon ? 0 : 8}>
          {rigthIcon ?? <Icon name="close-line" size={24} style={{ opacity: 0 }} />}
        </Box>
      )}
    </Row>
  )
}
