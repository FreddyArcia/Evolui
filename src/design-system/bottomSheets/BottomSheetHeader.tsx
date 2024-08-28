import { Box } from '../components/Box'
import { Icon } from '../components/Icon'
import { Row } from '../components/Row'
import { Text } from '../components/Text'
import { Touchable } from '../components/Touchables/Touchable'

export const BottomSheetHeader = ({
  title,
  numberOfLines = undefined,
  showCloseButton,
  rigthIcon,
  onClose,
}: {
  title?: string
  numberOfLines?: number
  showCloseButton?: boolean
  rigthIcon?: React.ReactNode
  onClose?: () => void
}) => {
  if (!showCloseButton && !title) {
    return null
  }

  return (
    <Row alignItems="center" px={8} py={8} pt={12}>
      {showCloseButton && (
        <Touchable onPress={onClose} hitSlop={10} p={4} pl={8}>
          <Icon name='arrow-down-s-line' size={24} />
        </Touchable>
      )}
      <Box flex={1} px={4}>
        <Text.Body style={{textAlign: 'center'}} numberOfLines={numberOfLines} allowFontScaling={false}>
          {title}
        </Text.Body>
      </Box>
      {showCloseButton && (
        <Touchable onPress={onClose} hitSlop={10} p={4} pl={8}>
          {rigthIcon ?? <Icon name="close-line" size={24} style={{opacity: 0}} />}
        </Touchable>
      )}
    </Row>
  )
}
