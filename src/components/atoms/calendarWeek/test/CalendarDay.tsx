import React, { useState, useEffect, useRef, useMemo } from 'react'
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
  showDayName?: any //PropTypes.bool,
  showDayNumber?: boolean
  calendarColor?: string
  width?: number
  height?: number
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
  disabledDateOpacity?: number
  styleWeekend?: boolean
  customDatesStyles?: any //PropTypes.oneOfType([PropTypes.array, PropTypes.func]),
  markedDatesStyle?: any //PropTypes.object,
  allowDayTextScaling?: boolean
  calendarAnimation?: any //PropTypes.object,
  registerAnimation: any //PropTypes.func.isRequired,
  daySelectionAnimation?: any //PropTypes.object,
  useNativeDriver?: boolean
  scrollable?: boolean
  upperCaseDays?: boolean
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
    type: '',
    duration: 300,
    borderWidth: 1,
    borderHighlightColor: 'black',
    highlightColor: 'yellow',
    animType: LayoutAnimation.Types.easeInEaseOut,
    animUpdateType: LayoutAnimation.Types.easeInEaseOut,
    animProperty: LayoutAnimation.Properties.opacity,
    animSpringDamping: undefined,
  },
  useNativeDriver = true,
  scrollable,
  upperCaseDays = true,
}: CalendarDayProps) => {
  const animatedValue = useRef(new Animated.Value(0)).current
  const [isFirstRender, setIsFirstRender] = useState(true)

  const handleLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    setSizes((prevSizes) => ({
      ...prevSizes,
      containerWidth: width,
      containerHeight: height,
    }));
  };

  const calcSizes = (width: number, height: number) => ({
    containerWidth: Math.round(width),
    containerHeight: Math.round(height),
    containerBorderRadius: Math.round(width / 2),
    dateNameFontSize: Math.round(width / 5),
    dateNumberFontSize: Math.round(width / 2.9),
  })

  const [sizes, setSizes] = useState(calcSizes(width, height))
  const [enabled, setEnabled] = useState(isDateAllowed(date, datesBlacklist, datesWhitelist))
  const [selected, setSelected] = useState(isDateSelected(date, selectedDate))
  const [customStyle, setCustomStyle] = useState(getCustomDateStyle(date, customDatesStyles))
  const [marking, setMarking] = useState(getDateMarking(date, markedDates))

  useEffect(() => {
    if (!scrollable) {
      const animation = createAnimation()
      registerAnimation(animation)

      /* return () => {
        animation?.stop()
      } */
    }
  }, [scrollable, calendarAnimation])

  const isDateSelectedNow = useMemo(() => isDateSelected(date, selectedDate), [date, selectedDate])
  const isDateAllowedNow = useMemo(
    () => isDateAllowed(date, datesBlacklist, datesWhitelist),
    [date, datesBlacklist, datesWhitelist]
  )
  const customDateStyle = useMemo(
    () => getCustomDateStyle(date, customDatesStyles),
    [date, customDatesStyles]
  )
  const dateMarking = useMemo(() => getDateMarking(date, markedDates), [date, markedDates])

  useEffect(() => {
    if (width !== sizes.containerWidth || height !== sizes.containerHeight) {
      setSizes(calcSizes(width, height))
    }
  }, [width, height])

  useEffect(() => {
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

    // Only apply animation if the date is changing and it's not the first render
    if (isFirstRender) {
      setIsFirstRender(false) // Skip animation for the first render
    } else if (!date.isSame(selectedDate, 'day')) {
      LayoutAnimation.configureNext(configurableAnimation)
    }

    if (isDateSelectedNow !== selected) setSelected(isDateSelectedNow)
    if (isDateAllowedNow !== enabled) setEnabled(isDateAllowedNow)
    if (customDateStyle !== customStyle) setCustomStyle(customDateStyle)
    if (dateMarking !== marking) setMarking(dateMarking)
  }, [isDateSelectedNow, isDateAllowedNow, customDateStyle, dateMarking])

  function isDateSelected(date, selectedDate): boolean {
    if (!date || !selectedDate) {
      return date === selectedDate
    }
    return date.isSame(selectedDate, 'day')
  }

  function isDateAllowed(date, datesBlacklist, datesWhitelist): boolean {
    if (Array.isArray(datesBlacklist)) {
      for (let disallowed of datesBlacklist) {
        if (
          disallowed.start &&
          disallowed.end &&
          date.isBetween(disallowed.start, disallowed.end, 'day', '[]')
        ) {
          return false
        } else if (date.isSame(disallowed, 'day')) {
          return false
        }
      }
    } else if (datesBlacklist instanceof Function) {
      return !datesBlacklist(date)
    }

    if (Array.isArray(datesWhitelist)) {
      for (let allowed of datesWhitelist) {
        if (
          allowed.start &&
          allowed.end &&
          date.isBetween(allowed.start, allowed.end, 'day', '[]')
        ) {
          return true
        } else if (date.isSame(allowed, 'day')) {
          return true
        }
      }
      return false
    } else if (datesWhitelist instanceof Function) {
      return datesWhitelist(date)
    }

    return true
  }

  function getCustomDateStyle(date, customDatesStyles) {
    if (Array.isArray(customDatesStyles)) {
      for (let customDateStyle of customDatesStyles) {
        if (
          customDateStyle.endDate &&
          date.isBetween(customDateStyle.startDate, customDateStyle.endDate, 'day', '[]')
        ) {
          return customDateStyle
        } else if (date.isSame(customDateStyle.startDate, 'day')) {
          return customDateStyle
        }
      }
    } else if (customDatesStyles instanceof Function) {
      return customDatesStyles(date)
    }
  }

  function getDateMarking(day, markedDates) {
    if (Array.isArray(markedDates)) {
      return markedDates.find((md) => moment(day).isSame(md.date, 'day')) || {}
    } else if (markedDates instanceof Function) {
      return markedDates(day) || {}
    }
  }

  const createAnimation = () => {
    if (calendarAnimation) {
      return Animated.timing(animatedValue, {
        toValue: 1,
        duration: calendarAnimation.duration,
        easing: Easing.linear,
        useNativeDriver,
      })
    }
  }

  const renderDots = (marking) => {
    const baseDotStyle = [styles.dot, styles.visibleDot]
    const validDots = marking.dots
      .filter((dot) => dot && dot.color)
      .map((dot, index: number) => (
        <View
          key={index}
          style={[baseDotStyle, { backgroundColor: dot.color }, markedDatesStyle]}
        />
      ))

    return <View style={styles.dotsContainer}>{validDots}</View>
  }

  const renderMarking = () => {
    if (!markedDates || markedDates.length === 0) return
    if (marking.dots) return renderDots(marking)
    return (
      <View style={styles.dotsContainer}>
        <View style={styles.dot} />
      </View>
    )
  }

  const dayStyles = {
    responsiveDateContainerStyle: {
      width: sizes.containerWidth,
      height: sizes.containerHeight,
      borderRadius: sizes.containerBorderRadius,
    },
  }

  const renderDayComponent = useMemo(
    () => (
      <TouchableOpacity onPress={() => onDateSelected(date)} disabled={!enabled}>
        <View style={[styles.dateContainer, dayStyles.responsiveDateContainerStyle]}>
          {showDayName && (
            <Text style={[styles.dateName, { fontSize: sizes.dateNameFontSize }, dateNameStyle]}>
              {upperCaseDays ? date.format('ddd').toUpperCase() : date.format('ddd')}
            </Text>
          )}
          {showDayNumber && (
            <Text
              style={[styles.dateNumber, { fontSize: sizes.dateNumberFontSize }, dateNumberStyle]}
            >
              {String(date.date()).padStart(2, '0')}
            </Text>
          )}
          {renderMarking()}
        </View>
      </TouchableOpacity>
    ),
    [
      date,
      enabled,
      showDayName,
      showDayNumber,
      sizes,
      dateNameStyle,
      dateNumberStyle,
      upperCaseDays,
    ]
  )

  return (
    <View style={styles.dateRootContainer}>
      {calendarAnimation && !scrollable ? (
        <Animated.View style={{ opacity: animatedValue }}>{renderDayComponent}</Animated.View>
      ) : (
        renderDayComponent
      )}
    </View>
  )
}

export default React.memo(CalendarDay)
