import React, { useState, useEffect, useCallback, useMemo } from 'react'
import moment from 'moment'
import { Text, View, Animated, Easing, LayoutAnimation, TouchableOpacity } from 'react-native'
import styles from './CalendarStyle.js'

interface CalendarDayProps {
  date: any //PropTypes.object.isRequired,
  selectedDate?: any //PropTypes.any,
  onDateSelected: any //PropTypes.func.isRequired,
  dayComponent?: any //PropTypes.any,
  datesWhitelist?: any //PropTypes.oneOfType([PropTypes.array, PropTypes.func]),
  datesBlacklist?: any //PropTypes.oneOfType([PropTypes.array, PropTypes.func]),
  markedDates?: any //PropTypes.oneOfType([PropTypes.array, PropTypes.func]),
  showDayName?: boolean //PropTypes.bool,
  showDayNumber?: boolean //PropTypes.bool,
  calendarColor?: string //PropTypes.string,
  width?: number //PropTypes.number,
  height?: number //PropTypes.number,
  dateNameStyle?: any //PropTypes.any,
  dateNumberStyle?: any //PropTypes.any,
  dayContainerStyle?: any //PropTypes.any,
  weekendDateNameStyle?: any //PropTypes.any,
  weekendDateNumberStyle?: any //PropTypes.any,
  highlightDateContainerStyle?: any //PropTypes.any,
  highlightDateNameStyle?: any //PropTypes.any,
  highlightDateNumberStyle?: any //PropTypes.any,
  highlightDateNumberContainerStyle?: any //PropTypes.any,
  disabledDateNameStyle?: any //PropTypes.any,
  disabledDateNumberStyle?: any //PropTypes.any,
  disabledDateOpacity?: any //PropTypes.number,
  styleWeekend?: boolean //PropTypes.bool,
  customDatesStyles?: any //PropTypes.oneOfType([PropTypes.array, PropTypes.func]),
  markedDatesStyle?: any //PropTypes.object,
  allowDayTextScaling?: boolean //PropTypes.bool,
  calendarAnimation?: any //PropTypes.object,
  registerAnimation: any //PropTypes.func.isRequired,
  daySelectionAnimation?: any //PropTypes.object,
  useNativeDriver?: boolean //PropTypes.bool,
  scrollable?: boolean //PropTypes.bool,
  upperCaseDays?: boolean //PropTypes.bool,
}

const CalendarDay = ({
  date,
  selectedDate,
  onDateSelected,
  dayComponent: DayComponent,
  datesWhitelist,
  datesBlacklist,
  markedDates,
  showDayName = true,
  showDayNumber = true,
  calendarColor,
  width = 0,
  height = 0,
  dateNameStyle,
  dateNumberStyle,
  dayContainerStyle,
  weekendDateNameStyle,
  weekendDateNumberStyle,
  highlightDateContainerStyle,
  highlightDateNameStyle,
  highlightDateNumberStyle,
  highlightDateNumberContainerStyle,
  disabledDateNameStyle,
  disabledDateNumberStyle,
  disabledDateOpacity,
  styleWeekend = true,
  customDatesStyles,
  markedDatesStyle,
  allowDayTextScaling,
  calendarAnimation,
  registerAnimation,
  daySelectionAnimation = {
    type: '', // animations disabled by default
    duration: 300,
    borderWidth: 1,
    borderHighlightColor: 'black',
    highlightColor: 'yellow',
    animType: LayoutAnimation.Types.easeInEaseOut,
    animUpdateType: LayoutAnimation.Types.easeInEaseOut,
    animProperty: LayoutAnimation.Properties.opacity,
    animSpringDamping: undefined, // Only applicable for LayoutAnimation.Types.spring,
  },
  useNativeDriver,
  scrollable,
  upperCaseDays = true,
}: CalendarDayProps) => {
  // Initialize state variables
  const [enabled, setEnabled] = useState(isDateAllowed(date, datesBlacklist, datesWhitelist))
  const [selected, setSelected] = useState(isDateSelected(date, selectedDate))
  const [customStyle, setCustomStyle] = useState(getCustomDateStyle(date, customDatesStyles))
  const [marking, setMarking] = useState(getDateMarking(date, markedDates))
  const [animatedValue] = useState(new Animated.Value(0)) // For animation

  // Calculate sizes (containerWidth, containerHeight, etc.)
  const sizes = useMemo(() => calcSizes({ width, height }), [width, height])

  // Register animation when the component mounts
  useEffect(() => {
    if (!scrollable) {
      const animation = createAnimation()
      if (animation) {
        registerAnimation(animation)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // Run only once on mount

  // Handle prop changes (mimics componentDidUpdate)
  useEffect(() => {
    let doStateUpdate = false
    const hasDateChanged = prevDateRef.current !== date

    // Only update if the selected state actually needs to change
    if (selectedDate !== prevSelectedDateRef.current || hasDateChanged) {
      if (daySelectionAnimation.type !== '' && !scrollable) {
        configureAnimation()
      }

      const newSelected = isDateSelected(date, selectedDate)
      if (newSelected !== selected) {
        setSelected(newSelected)
        doStateUpdate = true
      }
    }

    // Custom style update only if it has actually changed
    if (customDatesStyles !== prevCustomDatesStylesRef.current || hasDateChanged) {
      const newCustomStyle = getCustomDateStyle(date, customDatesStyles)
      if (newCustomStyle !== customStyle) {
        setCustomStyle(newCustomStyle)
        doStateUpdate = true
      }
    }

    // Similarly for marking and enabling
    if (markedDates !== prevMarkedDatesRef.current || hasDateChanged) {
      const newMarking = getDateMarking(date, markedDates)
      if (newMarking !== marking) {
        setMarking(newMarking)
        doStateUpdate = true
      }
    }

    if (
      datesBlacklist !== prevDatesBlacklistRef.current ||
      datesWhitelist !== prevDatesWhitelistRef.current ||
      hasDateChanged
    ) {
      const newEnabled = isDateAllowed(date, datesBlacklist, datesWhitelist)
      if (newEnabled !== enabled) {
        setEnabled(newEnabled)
        doStateUpdate = true
      }
    }

    // Update refs for next comparison
    prevDateRef.current = date
    prevSelectedDateRef.current = selectedDate
    prevWidthRef.current = width
    prevHeightRef.current = height
    prevCustomDatesStylesRef.current = customDatesStyles
    prevMarkedDatesRef.current = markedDates
    prevDatesBlacklistRef.current = datesBlacklist
    prevDatesWhitelistRef.current = datesWhitelist

    // Optional: Skip re-render if no state update occurred
    if (!doStateUpdate) return
  }, [
    date,
    selectedDate,
    width,
    height,
    customDatesStyles,
    markedDates,
    datesBlacklist,
    datesWhitelist,
    daySelectionAnimation,
    scrollable,
    selected,
    customStyle,
    marking,
    enabled,
  ])

  // Refs to store previous props for comparison
  const prevDateRef = React.useRef(date)
  const prevSelectedDateRef = React.useRef(selectedDate)
  const prevWidthRef = React.useRef(width)
  const prevHeightRef = React.useRef(height)
  const prevCustomDatesStylesRef = React.useRef(customDatesStyles)
  const prevMarkedDatesRef = React.useRef(markedDates)
  const prevDatesBlacklistRef = React.useRef(datesBlacklist)
  const prevDatesWhitelistRef = React.useRef(datesWhitelist)

  // Helper functions
  function isDateSelected(date, selectedDate) {
    if (!date || !selectedDate) {
      return date === selectedDate
    }
    return date.isSame(selectedDate, 'day')
  }

  function isDateAllowed(date, datesBlacklist, datesWhitelist) {
    // Blacklist overrides whitelist
    if (Array.isArray(datesBlacklist)) {
      for (let disallowed of datesBlacklist) {
        if (disallowed.start && disallowed.end) {
          if (date.isBetween(disallowed.start, disallowed.end, 'day', '[]')) {
            return false
          }
        } else {
          if (date.isSame(disallowed, 'day')) {
            return false
          }
        }
      }
    } else if (typeof datesBlacklist === 'function') {
      if (datesBlacklist(date)) {
        return false
      }
    }

    // Whitelist
    if (Array.isArray(datesWhitelist)) {
      for (let allowed of datesWhitelist) {
        if (allowed.start && allowed.end) {
          if (date.isBetween(allowed.start, allowed.end, 'day', '[]')) {
            return true
          }
        } else {
          if (date.isSame(allowed, 'day')) {
            return true
          }
        }
      }
      return false
    } else if (typeof datesWhitelist === 'function') {
      return datesWhitelist(date)
    }

    return true
  }

  function getCustomDateStyle(date, customDatesStyles) {
    if (Array.isArray(customDatesStyles)) {
      for (let customDateStyle of customDatesStyles) {
        if (customDateStyle.endDate) {
          if (date.isBetween(customDateStyle.startDate, customDateStyle.endDate, 'day', '[]')) {
            return customDateStyle
          }
        } else {
          if (date.isSame(customDateStyle.startDate, 'day')) {
            return customDateStyle
          }
        }
      }
    } else if (typeof customDatesStyles === 'function') {
      return customDatesStyles(date)
    }
    return null
  }

  function getDateMarking(day, markedDates) {
    if (Array.isArray(markedDates)) {
      if (markedDates.length === 0) {
        return {}
      }
      return markedDates.find((md) => moment(day).isSame(md.date, 'day')) || {}
    } else if (typeof markedDates === 'function') {
      return markedDates(day) || {}
    }
    return {}
  }

  function calcSizes({ width, height }) {
    return {
      containerWidth: Math.round(width),
      containerHeight: Math.round(height),
      containerBorderRadius: Math.round(width / 2),
      dateNameFontSize: Math.round(width / 5),
      dateNumberFontSize: Math.round(width / 2.9),
    }
  }

  // Animation functions
  const createAnimation = useCallback(() => {
    if (calendarAnimation) {
      const animation = Animated.timing(animatedValue, {
        toValue: 1,
        duration: calendarAnimation.duration,
        easing: Easing.linear,
        useNativeDriver: useNativeDriver || false,
      })
      return animation
    }
    return null
  }, [calendarAnimation, animatedValue, useNativeDriver])

  const configureAnimation = useCallback(() => {
    const configurableAnimation = {
      duration: daySelectionAnimation.duration || 300,
      create: {
        type: daySelectionAnimation.animType || LayoutAnimation.Types.easeInEaseOut,
        property: daySelectionAnimation.animProperty || LayoutAnimation.Properties.opacity,
      },
      update: {
        type: daySelectionAnimation.animUpdateType || LayoutAnimation.Types.easeInEaseOut,
        springDamping: daySelectionAnimation.animSpringDamping,
      },
      delete: {
        type: daySelectionAnimation.animType || LayoutAnimation.Types.easeInEaseOut,
        property: daySelectionAnimation.animProperty || LayoutAnimation.Properties.opacity,
      },
    }
    LayoutAnimation.configureNext(configurableAnimation)
  }, [daySelectionAnimation])

  // Marking rendering functions
  const renderMarking = useCallback(() => {
    if (!markedDates || (Array.isArray(markedDates) && markedDates.length === 0)) {
      return null
    }
    if (marking.dots && Array.isArray(marking.dots) && marking.dots.length > 0) {
      return renderDots(marking)
    }
    if (marking.lines && Array.isArray(marking.lines) && marking.lines.length > 0) {
      return renderLines(marking)
    }
    // Default empty spacer
    return (
      <View style={styles.dotsContainer}>
        <View style={[styles.dot]} />
      </View>
    )
  }, [marking, markedDates])

  const renderDots = useCallback(
    (markingData) => {
      const baseDotStyle = [styles.dot, styles.visibleDot]
      const markedDatesStyleObj = markedDatesStyle || {}
      const formattedDate = date.format('YYYY-MM-DD')

      const validDots = markingData.dots
        .filter((d) => d && d.color)
        .map((dot, index) => {
          const selectedColor = dot.selectedColor || dot.selectedDotColor // selectedDotColor deprecated
          const backgroundColor = selected && selectedColor ? selectedColor : dot.color
          return (
            <View
              key={dot.key || `${formattedDate}-${index}`}
              style={[baseDotStyle, { backgroundColor }, markedDatesStyleObj]}
            />
          )
        })

      return <View style={styles.dotsContainer}>{validDots}</View>
    },
    [date, markedDatesStyle, selected]
  )

  const renderLines = useCallback(
    (markingData) => {
      const baseLineStyle = [styles.line, styles.visibleLine]
      const markedDatesStyleObj = markedDatesStyle || {}

      const validLines = markingData.lines
        .filter((d) => d && d.color)
        .map((line, index) => {
          const backgroundColor = selected && line.selectedColor ? line.selectedColor : line.color
          const lineWidth = width * 0.6

          return (
            <View
              key={line.key || `${index}`}
              style={[baseLineStyle, { backgroundColor, width: lineWidth }, markedDatesStyleObj]}
            />
          )
        })

      return <View style={styles.linesContainer}>{validLines}</View>
    },
    [width, markedDatesStyle, selected]
  )

  // Rendering the component
  let dayContent
  if (DayComponent) {
    dayContent = (
      <DayComponent
        date={date}
        selected={selected}
        enabled={enabled}
        marking={marking}
        customStyle={customStyle}
        sizes={sizes}
      />
    )
  } else {
    dayContent = (
      <TouchableOpacity onPress={() => onDateSelected(date)} disabled={!enabled}>
        <View
          style={[
            styles.dateContainer,
            {
              width: sizes.containerWidth,
              height: sizes.containerHeight,
              borderRadius: sizes.containerBorderRadius,
            },
            customStyle?.dateContainerStyle,
          ]}
        >
          {showDayName && (
            <Text
              style={[
                { fontSize: sizes.dateNameFontSize },
                enabled ? dateNameStyle : disabledDateNameStyle,
                customStyle?.dateNameStyle,
                enabled && selected
                  ? [styles.dateName, highlightDateNameStyle, customStyle?.highlightDateNameStyle]
                  : null,
              ]}
              allowFontScaling={allowDayTextScaling}
            >
              {upperCaseDays ? date.format('ddd').toUpperCase() : date.format('ddd')}
            </Text>
          )}
          {showDayNumber && (
            <View
              style={[
                selected ? highlightDateNumberContainerStyle : {},
                customStyle?.highlightDateNumberContainerStyle,
              ]}
            >
              <Text
                style={[
                  { fontSize: sizes.dateNumberFontSize },
                  enabled ? dateNumberStyle : disabledDateNumberStyle,
                  customStyle?.dateNumberStyle,
                  enabled && selected
                    ? [
                        styles.dateNumber,
                        highlightDateNumberStyle,
                        customStyle?.highlightDateNumberStyle,
                      ]
                    : null,
                ]}
                allowFontScaling={allowDayTextScaling}
              >
                {date.date()}
              </Text>
            </View>
          )}
          {renderMarking()}
        </View>
      </TouchableOpacity>
    )
  }

  return calendarAnimation && !scrollable ? (
    <Animated.View style={[styles.dateRootContainer, { opacity: animatedValue }]}>
      {dayContent}
    </Animated.View>
  ) : (
    <View style={styles.dateRootContainer}>{dayContent}</View>
  )
}

// Define helper functions outside the component for better readability
function isDateSelected(date, selectedDate) {
  if (!date || !selectedDate) {
    return date === selectedDate
  }
  return date.isSame(selectedDate, 'day')
}

function isDateAllowed(date, datesBlacklist, datesWhitelist) {
  // Blacklist overrides whitelist
  if (Array.isArray(datesBlacklist)) {
    for (let disallowed of datesBlacklist) {
      if (disallowed.start && disallowed.end) {
        if (date.isBetween(disallowed.start, disallowed.end, 'day', '[]')) {
          return false
        }
      } else {
        if (date.isSame(disallowed, 'day')) {
          return false
        }
      }
    }
  } else if (typeof datesBlacklist === 'function') {
    if (datesBlacklist(date)) {
      return false
    }
  }

  // Whitelist
  if (Array.isArray(datesWhitelist)) {
    for (let allowed of datesWhitelist) {
      if (allowed.start && allowed.end) {
        if (date.isBetween(allowed.start, allowed.end, 'day', '[]')) {
          return true
        }
      } else {
        if (date.isSame(allowed, 'day')) {
          return true
        }
      }
    }
    return false
  } else if (typeof datesWhitelist === 'function') {
    return datesWhitelist(date)
  }

  return true
}

function getCustomDateStyle(date, customDatesStyles) {
  if (Array.isArray(customDatesStyles)) {
    for (let customDateStyle of customDatesStyles) {
      if (customDateStyle.endDate) {
        if (date.isBetween(customDateStyle.startDate, customDateStyle.endDate, 'day', '[]')) {
          return customDateStyle
        }
      } else {
        if (date.isSame(customDateStyle.startDate, 'day')) {
          return customDateStyle
        }
      }
    }
  } else if (typeof customDatesStyles === 'function') {
    return customDatesStyles(date)
  }
  return null
}

function getDateMarking(day, markedDates) {
  if (Array.isArray(markedDates)) {
    if (markedDates.length === 0) {
      return {}
    }
    return markedDates.find((md) => moment(day).isSame(md.date, 'day')) || {}
  } else if (typeof markedDates === 'function') {
    return markedDates(day) || {}
  }
  return {}
}

function calcSizes({ width, height }) {
  return {
    containerWidth: Math.round(width),
    containerHeight: Math.round(height),
    containerBorderRadius: Math.round(width / 2),
    dateNameFontSize: Math.round(width / 5),
    dateNumberFontSize: Math.round(width / 2.9),
  }
}

export default CalendarDay
