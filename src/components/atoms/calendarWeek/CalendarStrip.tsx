import React, { useState, useEffect, useRef, useCallback, ReactNode } from 'react'
import {
  View,
  Animated,
  PixelRatio,
  LayoutChangeEvent,
  StyleProp,
  ViewStyle,
  ImageSourcePropType,
} from 'react-native'
import PropTypes from 'prop-types'
import moment, { Moment } from 'moment'

import CalendarHeader from './CalendarHeader'
import CalendarDay from './CalendarDay'
import WeekSelector from './WeekSelector'
import CalendarScroller, { CalendarScrollerHandle } from './Scroller'
import styles from './CalendarStyle.js'

/**
 * Interface for Locale
 */
interface LocaleConfig {
  name: string
  config: object
}

/**
 * Interface for Custom Date Styles
 */
interface CustomDateStyle {
  date: Moment
  style: StyleProp<ViewStyle>
  textStyle?: StyleProp<ViewStyle>
}

/**
 * Interface for Props
 */
interface CalendarStripProps {
  style?: StyleProp<ViewStyle>
  innerStyle?: StyleProp<ViewStyle>
  calendarColor?: string

  numDaysInWeek?: number
  scrollable?: boolean
  scrollerPaging?: boolean
  externalScrollView?: () => ReactNode
  startingDate?: Moment | Date | string
  selectedDate?: Moment | Date | string
  onDateSelected?: (date?: Moment) => void
  onWeekChanged?: (startDate?: Moment, endDate?: Moment) => void
  onWeekScrollStart?: () => void
  onWeekScrollEnd?: () => void
  onHeaderSelected?: () => void
  updateWeek?: boolean
  useIsoWeekday?: boolean
  minDate?: Moment | Date | string
  maxDate?: Moment | Date | string
  datesWhitelist?: Array<Moment | Date | string> | ((date: Moment) => boolean)
  datesBlacklist?: Array<Moment | Date | string> | ((date: Moment) => boolean)
  headerText?: string

  markedDates?: Array<Moment | Date | string> | ((date: Moment) => boolean)
  scrollToOnSetSelectedDate?: boolean

  showMonth?: boolean
  showDayName?: boolean
  showDayNumber?: boolean
  showDate?: boolean

  dayComponent?: React.ComponentType<any>
  leftSelector?: ReactNode
  rightSelector?: ReactNode
  iconLeft?: ImageSourcePropType
  iconRight?: ImageSourcePropType
  iconStyle?: StyleProp<ViewStyle>
  iconLeftStyle?: StyleProp<ViewStyle>
  iconRightStyle?: StyleProp<ViewStyle>
  iconContainer?: StyleProp<ViewStyle>

  maxDayComponentSize?: number
  minDayComponentSize?: number
  dayComponentHeight?: number
  responsiveSizingOffset?: number

  calendarHeaderContainerStyle?: StyleProp<ViewStyle>
  calendarHeaderStyle?: StyleProp<ViewStyle>
  calendarHeaderFormat?: string
  calendarHeaderPosition?: 'above' | 'below'

  calendarAnimation?: {
    type: string
    [key: string]: any
  }
  daySelectionAnimation?: {
    type: string
    [key: string]: any
  }

  customDatesStyles?: Array<CustomDateStyle> | ((date: Moment) => CustomDateStyle | undefined)

  dateNameStyle?: StyleProp<ViewStyle>
  dateNumberStyle?: StyleProp<ViewStyle>
  dayContainerStyle?: StyleProp<ViewStyle>
  weekendDateNameStyle?: StyleProp<ViewStyle>
  weekendDateNumberStyle?: StyleProp<ViewStyle>
  highlightDateNameStyle?: StyleProp<ViewStyle>
  highlightDateNumberStyle?: StyleProp<ViewStyle>
  highlightDateNumberContainerStyle?: StyleProp<ViewStyle>
  highlightDateContainerStyle?: StyleProp<ViewStyle>
  disabledDateNameStyle?: StyleProp<ViewStyle>
  disabledDateNumberStyle?: StyleProp<ViewStyle>
  markedDatesStyle?: object
  disabledDateOpacity?: number
  styleWeekend?: boolean

  locale?: LocaleConfig
  shouldAllowFontScaling?: boolean
  useNativeDriver?: boolean
  upperCaseDays?: boolean
}

/**
 * Interface for Animation Registration
 */
type Animation = Animated.CompositeAnimation

const CalendarStrip: React.FC<CalendarStripProps> = ({
  style,
  innerStyle,
  calendarColor,
  numDaysInWeek = 7,
  scrollable = false,
  scrollerPaging = false,
  externalScrollView,
  startingDate: propStartingDate,
  selectedDate: propSelectedDate,
  onDateSelected,
  onWeekChanged,
  onWeekScrollStart,
  onWeekScrollEnd,
  onHeaderSelected,
  updateWeek = true,
  useIsoWeekday = true,
  minDate,
  maxDate,
  datesWhitelist,
  datesBlacklist,
  headerText,
  markedDates = [],
  scrollToOnSetSelectedDate = true,
  showMonth = true,
  showDayName = true,
  showDayNumber = true,
  showDate = true,
  dayComponent,
  leftSelector,
  rightSelector,
  iconLeft = require('./img/left-arrow-black.png'),
  iconRight = require('./img/right-arrow-black.png'),
  iconStyle,
  iconLeftStyle,
  iconRightStyle,
  iconContainer,
  maxDayComponentSize = 80,
  minDayComponentSize = 10,
  dayComponentHeight,
  responsiveSizingOffset = 0,
  calendarHeaderContainerStyle,
  calendarHeaderStyle,
  calendarHeaderFormat = 'MMMM YYYY',
  calendarHeaderPosition = 'above',
  calendarAnimation,
  daySelectionAnimation,
  customDatesStyles = [],
  dateNameStyle,
  dateNumberStyle,
  dayContainerStyle,
  weekendDateNameStyle,
  weekendDateNumberStyle,
  highlightDateNameStyle,
  highlightDateNumberStyle,
  highlightDateNumberContainerStyle,
  highlightDateContainerStyle,
  disabledDateNameStyle,
  disabledDateNumberStyle,
  markedDatesStyle,
  disabledDateOpacity = 0.3,
  styleWeekend = true,
  locale,
  shouldAllowFontScaling = true,
  useNativeDriver = true,
  upperCaseDays = true,
}) => {
  const numDaysScroll = 366 // prefer even number divisible by 3

  // Initialize locale if provided
  useEffect(() => {
    if (locale) {
      if (locale.name && locale.config) {
        moment.updateLocale(locale.name, locale.config)
      } else {
        throw new Error(
          "Locale prop is not in the correct format. Locale has to be an object with 'name' and 'config' properties!"
        )
      }
    }
  }, [locale])

  // Helper Functions

  const compareDates = useCallback(
    (date1?: Moment | Date | string, date2?: Moment | Date | string): boolean => {
      if (date1 && moment.isMoment(date1) && date2 && moment.isMoment(date2)) {
        return moment(date1).isSame(date2, 'day')
      } else {
        return JSON.stringify(date1) === JSON.stringify(date2)
      }
    },
    []
  )

  const setLocaleDate = useCallback(
    (date?: Moment | Date | string): Moment | undefined => {
      let _date: Moment | undefined = date ? moment(date) : undefined
      if (_date) {
        _date.set({ hour: 12 }) // keep date the same regardless of timezone shifts
        if (locale) {
          _date = _date.locale(locale.name)
        }
      }
      return _date
    },
    [locale]
  )

  const getInitialStartingDate = useCallback((): Moment => {
    if (propStartingDate) {
      return setLocaleDate(propStartingDate) as Moment
    } else {
      // Fallback when startingDate isn't provided. However, selectedDate
      // may also be undefined, defaulting to today's date.
      let date = setLocaleDate(moment(propSelectedDate)) || moment()
      return useIsoWeekday ? date.startOf('isoWeek') : date
    }
  }, [propStartingDate, propSelectedDate, setLocaleDate, useIsoWeekday])
  
  // State Hooks
  const [startingDate, setStartingDateState] = useState<any>(getInitialStartingDate)
  const [selectedDate, setSelectedDateState] = useState<Moment | undefined>(
    setLocaleDate(propSelectedDate)
  )
  const [datesList, setDatesList] = useState<Array<{ date: Moment }>>([])
  const [days, setDays] = useState<ReactNode[]>([])
  const [dayComponentWidth, setDayComponentWidth] = useState<number>(0)
  const [height, setHeight] = useState<number>(0)
  const [monthFontSize, setMonthFontSize] = useState<number>(0)
  const [selectorSize, setSelectorSize] = useState<number>(0)
  const [numVisibleDays, setNumVisibleDays] = useState<number>(numDaysInWeek)
  const [weekStartDate, setWeekStartDate] = useState<any | null>(null)
  const [weekEndDate, setWeekEndDate] = useState<any | null>(null)
  const [marginHorizontal, setMarginHorizontal] = useState<number>(0)
  const [initialScrollerIndex, setInitialScrollerIndex] = useState<number>(0)
  
  // Refs
  const scrollerRef = useRef<CalendarScrollerHandle>(null) // Updated ref type
  const animationsRef = useRef<Animated.CompositeAnimation[]>([])
  const layoutRef = useRef<{ width: number }>({ width: 0 })
  const onLayoutTimerRef = useRef<NodeJS.Timeout | null>(null)

  const previousDatesBlacklistRef = useRef(datesBlacklist)
  const previousDatesWhitelistRef = useRef(datesWhitelist)
  const previousMarkedDatesRef = useRef(markedDates)
  const previousCustomDatesStylesRef = useRef(customDatesStyles)

interface DayProps {
    date: Moment
    key: string
    selectedDate?: Moment
    onDateSelected?: (date: Moment) => void
    scrollable: boolean
    datesWhitelist?: Array<Moment | Date | string> | ((date: Moment) => boolean)
    datesBlacklist?: Array<Moment | Date | string> | ((date: Moment) => boolean)
    showDayName: boolean
    showDayNumber: boolean
    dayComponent?: React.ComponentType<any>
    calendarColor?: string
    dateNameStyle?: StyleProp<ViewStyle>
    dateNumberStyle?: StyleProp<ViewStyle>
    dayContainerStyle?: StyleProp<ViewStyle>
    weekendDateNameStyle?: StyleProp<ViewStyle>
    weekendDateNumberStyle?: StyleProp<ViewStyle>
    highlightDateNameStyle?: StyleProp<ViewStyle>
    highlightDateNumberStyle?: StyleProp<ViewStyle>
    highlightDateNumberContainerStyle?: StyleProp<ViewStyle>
    highlightDateContainerStyle?: StyleProp<ViewStyle>
    disabledDateNameStyle?: StyleProp<ViewStyle>
    disabledDateNumberStyle?: StyleProp<ViewStyle>
    markedDatesStyle?: object
    disabledDateOpacity: number
    styleWeekend: boolean
    calendarAnimation?: {
      type: string
      [key: string]: any
    }
    registerAnimation: (animation: Animated.CompositeAnimation) => void
    daySelectionAnimation?: {
      type: string
      [key: string]: any
    }
    useNativeDriver: boolean
    customDatesStyles?: Array<CustomDateStyle> | ((date: Moment) => CustomDateStyle | undefined)
    markedDates?: Array<Moment | Date | string> | ((date: Moment) => boolean)
    height: number
    width: number
    marginHorizontal: number
    allowDayTextScaling: boolean
    upperCaseDays: boolean
  }

  // Helper to create day props
  const createDayProps = useCallback(
    (selectedDateParam?: Moment): any => ({
      selectedDate: selectedDateParam,
      onDateSelected: handleDateSelected,
      scrollable,
      datesWhitelist,
      datesBlacklist,
      showDayName,
      showDayNumber,
      dayComponent,
      calendarColor,
      dateNameStyle,
      dateNumberStyle,
      dayContainerStyle,
      weekendDateNameStyle,
      weekendDateNumberStyle,
      highlightDateNameStyle,
      highlightDateNumberStyle,
      highlightDateNumberContainerStyle,
      highlightDateContainerStyle,
      disabledDateNameStyle,
      disabledDateNumberStyle,
      markedDatesStyle,
      disabledDateOpacity,
      styleWeekend,
      calendarAnimation,
      registerAnimation,
      daySelectionAnimation,
      useNativeDriver,
      customDatesStyles,
      markedDates,
      height: dayComponentHeight || dayComponentWidth,
      width: dayComponentWidth,
      marginHorizontal: marginHorizontal,
      allowDayTextScaling: shouldAllowFontScaling,
      upperCaseDays,
    }),
    [
      scrollable,
      datesWhitelist,
      datesBlacklist,
      showDayName,
      showDayNumber,
      dayComponent,
      calendarColor,
      dateNameStyle,
      dateNumberStyle,
      dayContainerStyle,
      weekendDateNameStyle,
      weekendDateNumberStyle,
      highlightDateNameStyle,
      highlightDateNumberStyle,
      highlightDateNumberContainerStyle,
      highlightDateContainerStyle,
      disabledDateNameStyle,
      disabledDateNumberStyle,
      markedDatesStyle,
      disabledDateOpacity,
      styleWeekend,
      calendarAnimation,
      daySelectionAnimation,
      useNativeDriver,
      customDatesStyles,
      markedDates,
      dayComponentHeight,
      dayComponentWidth,
      marginHorizontal,
      shouldAllowFontScaling,
      upperCaseDays,
    ]
  )

  const renderDay = useCallback((props: any) => <CalendarDay {...props} />, [])


  // Function to create days based on starting date and selected date
  const createDays = useCallback(
    (
      startDate: Moment,
      selectedDateParam?: Moment
    ): any => {
      let _startingDate = startDate.clone()
      let daysArray: ReactNode[] = []
      let datesListArray: Array<{ date: Moment }> = []
      let initialIndex = 0

      let currentNumDaysInWeek = numDaysInWeek

      if (scrollable) {
        currentNumDaysInWeek = numDaysScroll
        // Center start date in scroller.
        _startingDate = startDate.clone().subtract(Math.floor(currentNumDaysInWeek / 2), 'days')
        if (minDate && moment(minDate).isAfter(_startingDate, 'day')) {
          _startingDate = moment(minDate)
        }
      }

      for (let i = 0; i < currentNumDaysInWeek; i++) {
        let date: Moment
        if (useIsoWeekday) {
          // isoWeekday starts from Monday
          date = setLocaleDate(_startingDate.clone().isoWeekday(i + 1)) as Moment
        } else {
          date = setLocaleDate(_startingDate.clone().add(i, 'days')) as Moment
        }

        if (scrollable) {
          if (maxDate && moment(maxDate).isBefore(date, 'day')) {
            break
          }
          if (date.isSame(startDate, 'day')) {
            initialIndex = i
          }
          datesListArray.push({ date })
        } else {
          daysArray.push(
            renderDay({
              date,
              key: date.format('YYYY-MM-DD'),
              ...createDayProps(selectedDateParam),
            })
          )
          datesListArray.push({ date })
        }
      }

      let newWeekStartDate: Moment | null = null
      let newWeekEndDate: Moment | null = null

      if (!scrollable) {
        newWeekStartDate = datesListArray[0]?.date || null
        newWeekEndDate =
          datesListArray[numDaysInWeek - 1]?.date ||
          datesListArray[datesListArray.length - 1]?.date ||
          null
      }

      return {
        days: daysArray,
        datesList: datesListArray,
        initialScrollerIndex: initialIndex,
        weekStartDate: newWeekStartDate,
        weekEndDate: newWeekEndDate,
      }
    },
    [
      scrollable,
      numDaysInWeek,
      numDaysScroll,
      useIsoWeekday,
      minDate,
      maxDate,
      setLocaleDate,
      renderDay,
      createDayProps,
    ]
  )

  // Effect to handle component updates similar to componentDidUpdate
  useEffect(() => {
    const shouldUpdate =
      !compareDates(propStartingDate, startingDate) ||
      !compareDates(propSelectedDate, selectedDate) ||
      datesBlacklist !== previousDatesBlacklistRef.current ||
      datesWhitelist !== previousDatesWhitelistRef.current ||
      markedDates !== previousMarkedDatesRef.current ||
      customDatesStyles !== previousCustomDatesStylesRef.current

    if (shouldUpdate) {
      // Protect against undefined startingDate prop
      const _startingDate = propStartingDate || startingDate
      const updatedStartingDate = setLocaleDate(_startingDate) as Moment
      const updatedSelectedDate = setLocaleDate(propSelectedDate)

      // Create new days data and destructure
      const {
        days: updatedDaysArray,
        datesList: updatedDatesList,
        initialScrollerIndex: updatedInitialScrollerIndex,
        weekStartDate: updatedWeekStartDate,
        weekEndDate: updatedWeekEndDate,
      } = createDays(updatedStartingDate, updatedSelectedDate)

      // Update state accordingly
      setStartingDateState(updatedStartingDate)
      setSelectedDateState(updatedSelectedDate)
      setDatesList(updatedDatesList)
      setDays(updatedDaysArray)
      setInitialScrollerIndex(updatedInitialScrollerIndex ?? 0) // Set default to 0 if undefined
      setWeekStartDate(updatedWeekStartDate)
      setWeekEndDate(updatedWeekEndDate)

      // Update previous props refs
      previousDatesBlacklistRef.current = datesBlacklist
      previousDatesWhitelistRef.current = datesWhitelist
      previousMarkedDatesRef.current = markedDates
      previousCustomDatesStylesRef.current = customDatesStyles
    }
  }, [
    propStartingDate,
    propSelectedDate,
    datesBlacklist,
    datesWhitelist,
    markedDates,
    customDatesStyles,
    compareDates,
    setLocaleDate,
    createDays,
    startingDate,
    selectedDate,
    initialScrollerIndex,
  ])


  // Effect to create days when dependencies change
  useEffect(() => {
    const newDays = createDays(startingDate, selectedDate)
    setDays(newDays.days)
    setDatesList(newDays.datesList)
    setInitialScrollerIndex(newDays.initialScrollerIndex || initialScrollerIndex)

    if (!scrollable) {
      setWeekStartDate(newDays.weekStartDate)
      setWeekEndDate(newDays.weekEndDate)
      if (onWeekChanged) {
        onWeekChanged(
          newDays.weekStartDate ? newDays.weekStartDate.clone() : undefined,
          newDays.weekEndDate ? newDays.weekEndDate.clone() : undefined
        )
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startingDate, selectedDate, scrollable])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (onLayoutTimerRef.current) {
        clearTimeout(onLayoutTimerRef.current)
      }
    }
  }, [])


  // Function to handle date selection
  const handleDateSelected = useCallback(
    (selectedDateParam: Moment) => {
      if (scrollable) {
        setSelectedDateState(selectedDateParam)
      } else {
        const updatedDays = createDays(startingDate, selectedDateParam)
        setSelectedDateState(selectedDateParam)
        setDays(updatedDays.days)
        setDatesList(updatedDays.datesList)
      }

      if (onDateSelected) {
        onDateSelected(selectedDateParam.clone())
      }

      if (scrollToOnSetSelectedDate && scrollerRef.current) {
        // Scroll to selected date, centered in the week
        const scrolledDate = selectedDateParam
          .clone()
          .subtract(Math.floor(numDaysInWeek / 2), 'days')
        scrollerRef.current.scrollToDate(scrolledDate)
      }
    },
    [scrollable, startingDate, createDays, onDateSelected, scrollToOnSetSelectedDate, numDaysInWeek]
  )

  // Functions to navigate weeks
  const getPreviousWeek = useCallback(() => {
    if (scrollable && scrollerRef.current) {
      scrollerRef.current.scrollLeft()
      return
    }
    animationsRef.current = []
    const previousWeekStartDate = startingDate.clone().subtract(1, 'w')
    const updatedDays = createDays(previousWeekStartDate)
    setStartingDateState(previousWeekStartDate)
    setDays(updatedDays.days)
    setDatesList(updatedDays.datesList)
  }, [scrollable, startingDate, createDays])

  const getNextWeek = useCallback(() => {
    if (scrollable && scrollerRef.current) {
      scrollerRef.current.scrollRight()
      return
    }
    animationsRef.current = []
    const nextWeekStartDate = startingDate.clone().add(1, 'w')
    const updatedDays = createDays(nextWeekStartDate)
    setStartingDateState(nextWeekStartDate)
    setDays(updatedDays.days)
    setDatesList(updatedDays.datesList)
  }, [scrollable, startingDate, createDays])

  // Function to update week start based on a new date
  const updateWeekStart = useCallback(
    (newStartDate: Moment, originalStartDate: Moment = startingDate): Moment => {
      if (!updateWeek) {
        return originalStartDate
      }
  
      // Start by setting the new start date to midnight to avoid timezone issues
      const startingDateMoment = moment(newStartDate).startOf('day')
      
      // Calculate the difference in days between the new and original start dates
      const daysDiff = startingDateMoment.diff(originalStartDate.clone().startOf('day'), 'days')
  
      // If there's no difference, return the original start date
      if (daysDiff === 0) {
        return originalStartDate
      }
  
      // Determine whether to add or subtract weeks based on the day difference
      const addOrSubtract = daysDiff > 0 ? 'add' : 'subtract'
  
      // Calculate the number of weeks to adjust
      let adjustWeeks = daysDiff / 7
      adjustWeeks = daysDiff > 0 ? Math.floor(adjustWeeks) : Math.ceil(Math.abs(adjustWeeks))
  
      // Ensure that at least one week is adjusted to avoid zero or negative adjustments
      adjustWeeks = adjustWeeks > 0 ? adjustWeeks : 1
  
      // Clone the original start date to avoid mutating it
      let updatedStartDate: Moment = originalStartDate.clone()
  
      // Use conditional statements to call the appropriate method
      if (addOrSubtract === 'add') {
        updatedStartDate = updatedStartDate.add(adjustWeeks, 'weeks')
      } else {
        updatedStartDate = updatedStartDate.subtract(adjustWeeks, 'weeks')
      }
  
      // Update and return the localized date
      return setLocaleDate(updatedStartDate) as Moment
    },
    [updateWeek, startingDate, setLocaleDate]
  )

  // Function to externally update the week view
  const updateWeekView = useCallback(
    (date: Moment | Date | string) => {
      const momentDate = moment(date)
      if (scrollable && scrollerRef.current) {
        scrollerRef.current.scrollToDate(momentDate)
        return
      }

      animationsRef.current = []
      let newStartingDate = momentDate
      newStartingDate = useIsoWeekday ? newStartingDate.startOf('isoWeek') : newStartingDate
      const updatedDays = createDays(newStartingDate)
      setStartingDateState(newStartingDate)
      setDays(updatedDays.days)
      setDatesList(updatedDays.datesList)
    },
    [scrollable, useIsoWeekday, createDays]
  )

  // Function to register animations from each day
  const registerAnimation = useCallback(
    (animation: Animated.CompositeAnimation) => {
      animationsRef.current.push(animation)
      if (animationsRef.current.length >= days.length) {
        if (calendarAnimation?.type && calendarAnimation.type.toLowerCase() === 'sequence') {
          Animated.sequence(animationsRef.current).start()
        } else {
          Animated.parallel(animationsRef.current).start()
        }
        animationsRef.current = []
      }
    },
    [calendarAnimation, days.length]
  )

  const handleLayoutDebounce = useCallback(
    (layout: { width: number }) => {
      const {
        responsiveSizingOffset: propResponsiveSizingOffset,
        maxDayComponentSize: propMaxDayComponentSize,
        minDayComponentSize: propMinDayComponentSize,
        showMonth: propShowMonth,
        showDate: propShowDate,
        scrollable: propScrollable,
        dayComponentHeight: propDayComponentHeight,
      } = {
        responsiveSizingOffset,
        maxDayComponentSize,
        minDayComponentSize,
        showMonth,
        showDate,
        scrollable,
        dayComponentHeight,
      }

      let csWidth = PixelRatio.roundToNearestPixel(layout.width)
      let computedDayComponentWidth = csWidth / numDaysInWeek + propResponsiveSizingOffset
      computedDayComponentWidth = Math.min(computedDayComponentWidth, propMaxDayComponentSize)
      computedDayComponentWidth = Math.max(computedDayComponentWidth, propMinDayComponentSize)
      let computedNumVisibleDays = numDaysInWeek
      let computedMarginHorizontal = 0

      if (propScrollable) {
        computedNumVisibleDays = Math.floor(csWidth / computedDayComponentWidth)
        // Scroller requires spacing between days
        computedMarginHorizontal = Math.round(computedDayComponentWidth * 0.05)
        computedDayComponentWidth = Math.round(computedDayComponentWidth * 0.9)
      }

      let computedMonthFontSize = Math.round(computedDayComponentWidth / 3.2)
      let computedSelectorSize = Math.round(computedDayComponentWidth / 2.5)
      let computedHeight = propShowMonth ? computedMonthFontSize : 0
      computedHeight += propShowDate ? propDayComponentHeight || computedDayComponentWidth : 0
      computedSelectorSize = Math.min(computedSelectorSize, computedHeight)

      setDayComponentWidth(computedDayComponentWidth)
      setHeight(computedHeight)
      setMonthFontSize(computedMonthFontSize)
      setSelectorSize(computedSelectorSize)
      setMarginHorizontal(computedMarginHorizontal)
      setNumVisibleDays(computedNumVisibleDays)

      // Recreate days based on new layout
      setDays(createDays(startingDate))
    },
    [
      responsiveSizingOffset,
      maxDayComponentSize,
      minDayComponentSize,
      showMonth,
      showDate,
      scrollable,
      dayComponentHeight,
      numDaysInWeek,
      createDays,
      startingDate,
    ]
  )

  // Layout handling
  const onLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const { width } = event.nativeEvent.layout
      if (width === layoutRef.current.width) {
        return
      }
      if (onLayoutTimerRef.current) {
        clearTimeout(onLayoutTimerRef.current)
      }
      layoutRef.current = { width }
      onLayoutTimerRef.current = setTimeout(() => {
        handleLayoutDebounce(layoutRef.current)
        onLayoutTimerRef.current = null
      }, 100)
    },
    [handleLayoutDebounce]
  )

  // Function to get item layout for FlatList
  const getItemLayout = useCallback(
    (data: any, index: number) => {
      const length = height * 1.05 // include margin
      return { length, offset: length * index, index }
    },
    [height]
  )

  // Function to update month and year in header
  const updateMonthYear = useCallback((weekStartDateParam: Moment, weekEndDateParam: Moment) => {
    setWeekStartDate(weekStartDateParam)
    setWeekEndDate(weekEndDateParam)
  }, [])

  // Render Functions

  const renderHeader = useCallback(() => {
    if (!showMonth) return null
    return (
      <CalendarHeader
        calendarHeaderFormat={calendarHeaderFormat}
        calendarHeaderContainerStyle={calendarHeaderContainerStyle}
        calendarHeaderStyle={calendarHeaderStyle}
        onHeaderSelected={onHeaderSelected}
        weekStartDate={weekStartDate}
        weekEndDate={weekEndDate}
        fontSize={monthFontSize}
        allowHeaderTextScaling={shouldAllowFontScaling}
        headerText={headerText}
      />
    )
  }, [
    showMonth,
    calendarHeaderFormat,
    calendarHeaderContainerStyle,
    calendarHeaderStyle,
    onHeaderSelected,
    weekStartDate,
    weekEndDate,
    monthFontSize,
    shouldAllowFontScaling,
    headerText,
  ])

  const renderWeekView = useCallback(
    (daysElements: ReactNode[]) => {
      if (scrollable && datesList.length) {
        return (
          <CalendarScroller
            ref={scrollerRef}
            data={datesList}
            pagingEnabled={scrollerPaging}
            renderDay={renderDay}
            renderDayParams={{ ...createDayProps(selectedDate) }}
            maxSimultaneousDays={numDaysScroll}
            initialRenderIndex={initialScrollerIndex}
            minDate={minDate}
            maxDate={maxDate}
            updateMonthYear={updateMonthYear}
            onWeekChanged={onWeekChanged}
            onWeekScrollStart={onWeekScrollStart}
            onWeekScrollEnd={onWeekScrollEnd}
            externalScrollView={externalScrollView}
          />
        )
      }

      return daysElements
    },
    [
      scrollable,
      datesList.length,
      scrollerPaging,
      renderDay,
      createDayProps,
      selectedDate,
      numDaysScroll,
      initialScrollerIndex,
      minDate,
      maxDate,
      updateMonthYear,
      onWeekChanged,
      onWeekScrollStart,
      onWeekScrollEnd,
      externalScrollView,
    ]
  )

  return (
    <View style={[styles.calendarContainer, { backgroundColor: calendarColor }, style]}>
      <View style={[innerStyle, { height }]}>
        {showDate && calendarHeaderPosition === 'above' && renderHeader()}

        <View style={styles.datesStrip}>
          <WeekSelector
            controlDate={minDate}
            iconComponent={leftSelector}
            iconContainerStyle={iconContainer}
            iconInstanceStyle={iconLeftStyle}
            iconStyle={iconStyle}
            imageSource={iconLeft}
            onPress={getPreviousWeek}
            weekStartDate={weekStartDate}
            weekEndDate={weekEndDate}
            size={selectorSize}
          />

          <View onLayout={onLayout} style={styles.calendarDates}>
            {showDate ? renderWeekView(days) : renderHeader()}
          </View>

          <WeekSelector
            controlDate={maxDate}
            iconComponent={rightSelector}
            iconContainerStyle={iconContainer}
            iconInstanceStyle={iconRightStyle}
            iconStyle={iconStyle}
            imageSource={iconRight}
            onPress={getNextWeek}
            weekStartDate={weekStartDate}
            weekEndDate={weekEndDate}
            size={selectorSize}
          />
        </View>

        {showDate && calendarHeaderPosition === 'below' && renderHeader()}
      </View>
    </View>
  )
}

// Export the component wrapped with React.memo for performance optimization
export default React.memo(CalendarStrip)
