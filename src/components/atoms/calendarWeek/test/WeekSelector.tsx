import React, { memo } from 'react'
import {
  Image,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  TouchableOpacity,
  ViewStyle,
} from 'react-native'
import moment, { Moment } from 'moment'
import styles from './CalendarStyle.js'

interface WeekSelectorProps {
  controlDate?: string | undefined
  iconComponent?: React.ReactNode
  iconContainerStyle?: StyleProp<ViewStyle> //PropTypes.oneOfType([PropTypes.object, PropTypes.number]),
  iconInstanceStyle?: StyleProp<ImageStyle> //PropTypes.oneOfType([PropTypes.object, PropTypes.number]),
  iconStyle?: StyleProp<ImageStyle> //PropTypes.oneOfType([PropTypes.object, PropTypes.number, PropTypes.array]),
  imageSource?: ImageSourcePropType //PropTypes.oneOfType([PropTypes.string, PropTypes.object, PropTypes.number]),
  size?: number
  onPress?: (() => void) | undefined
  weekStartDate?: Moment
  weekEndDate?: Moment
}

const WeekSelector = ({
  controlDate,
  iconComponent,
  iconContainerStyle,
  iconInstanceStyle,
  iconStyle,
  imageSource,
  onPress,
  weekEndDate,
  weekStartDate,
  size,
}: WeekSelectorProps) => {

  const isEnabled = (
    controlDate: string | undefined,
    weekStartDate: Moment | undefined,
    weekEndDate: Moment | undefined
  ): boolean => {
    if (controlDate) {
      return !moment(controlDate).isBetween(weekStartDate, weekEndDate, 'day', '[]')
    }
    return true
  }

  const enabled = isEnabled(controlDate, weekStartDate, weekEndDate)
  const opacity = { opacity: enabled ? 1 : 0.5 } // Adjust opacity based on enabled state

  let component

  // Check if iconComponent is a valid React element
  if (React.isValidElement(iconComponent)) {
    // Explicitly cast iconComponent to have 'style' prop
    component = React.cloneElement(iconComponent as React.ReactElement<any>, {
      style: [iconComponent.props.style, { opacity: opacity.opacity }],
    })
  } else if (Array.isArray(iconComponent)) {
    // If iconComponent is an array, render it as is
    component = iconComponent
  } else {
    // Default rendering of an image if no custom component is provided
    const imageSize = { width: size, height: size }
    component = (
      <Image
        style={[styles.icon, imageSize, iconStyle, iconInstanceStyle, opacity]}
        source={typeof imageSource === 'string' ? { uri: imageSource } : imageSource}
      />
    )
  }

  return (
    <TouchableOpacity
      style={[styles.iconContainer, iconContainerStyle]}
      onPress={onPress}
      disabled={!enabled}
    >
      {component}
    </TouchableOpacity>
  )
}

// Optimize rendering with memo to avoid unnecessary re-renders
export default memo(WeekSelector, (prevProps, nextProps) => {
  // Compare props excluding iconComponent as JSON.stringify fails on React components
  const prevPropsWithoutIcon = { ...prevProps }
  const nextPropsWithoutIcon = { ...nextProps }

  delete prevPropsWithoutIcon.iconComponent
  delete nextPropsWithoutIcon.iconComponent

  return (
    JSON.stringify(prevPropsWithoutIcon) === JSON.stringify(nextPropsWithoutIcon) &&
    prevProps.iconComponent === nextProps.iconComponent
  )
})
