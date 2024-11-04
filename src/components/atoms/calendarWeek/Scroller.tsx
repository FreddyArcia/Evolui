import React, { useState, useEffect, useRef, useCallback, forwardRef, useImperativeHandle } from 'react'
import { LayoutChangeEvent, View } from 'react-native'
import { RecyclerListView, DataProvider, LayoutProvider } from 'recyclerlistview'
import moment, { Moment } from 'moment'

interface CalendarScrollerProps {
  data: any //PropTypes.array.isRequired,
  initialRenderIndex?: number //PropTypes.number,
  renderDay?: any //PropTypes.func,
  renderDayParams: any //PropTypes.object.isRequired,
  minDate?: any //PropTypes.any,
  maxDate?: any //PropTypes.any,
  maxSimultaneousDays?: number | undefined //PropTypes.number,
  updateMonthYear?: any //PropTypes.func,
  onWeekChanged?: any //PropTypes.func,
  onWeekScrollStart?: any //PropTypes.func,
  onWeekScrollEnd?: any //PropTypes.func,
  externalScrollView?: any //PropTypes.func,
  pagingEnabled?: boolean //PropTypes.bool,
}

interface VisibleDates {
  visibleStartDate: Moment | null
  visibleEndDate: Moment | null
  visibleStartIndex: number
}

interface PrevDates {
  prevStartDate: Moment | null
  prevEndDate: Moment | null
}

interface DaysData {
  data: DayItem[]
  numDays: number
  dataProvider: DataProvider
}

interface DayItem {
  date: Moment
}

export interface CalendarScrollerHandle {
  scrollToDate: (date: Moment | string | number) => void;
  scrollLeft: () => void;
  scrollRight: () => void;
}

const CalendarScroller = forwardRef<CalendarScrollerHandle, CalendarScrollerProps>(({
  data = [],
  initialRenderIndex,
  renderDay,
  renderDayParams = {},
  minDate,
  maxDate,
  maxSimultaneousDays,
  updateMonthYear,
  onWeekChanged,
  onWeekScrollStart,
  onWeekScrollEnd,
  externalScrollView,
  pagingEnabled,
}, ref) => {
  const [layout, setLayout] = useState(() => {
    const itemHeight = renderDayParams.height
    const itemWidth = renderDayParams.width + (renderDayParams.marginHorizontal || 0) * 2

    const layoutProvider = new LayoutProvider(
      () => 0, // only 1 view type
      (type, dim) => {
        dim.width = itemWidth
        dim.height = itemHeight
      }
    )

    return { layoutProvider, itemHeight, itemWidth }
  })

  // daysData state remains the same
  const [daysData, setDaysData] = useState<DaysData>(() => {
    const dataProvider = new DataProvider(
      (r1: DayItem, r2: DayItem) => !r1.date.isSame(r2.date, 'day')
    ).cloneWithRows(data)
    return {
      data,
      numDays: data.length,
      dataProvider,
    }
  })

  const [numVisibleItems, setNumVisibleItems] = useState<number>(1)

  // Initialize visibleDates with the VisibleDates interface
  const [visibleDates, setVisibleDates] = useState<VisibleDates>({
    visibleStartDate: null,
    visibleEndDate: null,
    visibleStartIndex: 0,
  })

  // Initialize prevDates with the PrevDates interface
  const [prevDates, setPrevDates] = useState<PrevDates>({
    prevStartDate: null,
    prevEndDate: null,
  })

  // Refs with correct typing
  const rlvRef = useRef<RecyclerListView<any, any> | null>(null)
  const timeoutResetPositionId = useRef<ReturnType<typeof setTimeout> | null>(null)
  const shiftingRef = useRef<boolean>(false)

  // Update layout when renderDayParams change
  useEffect(() => {
    const { width, height, marginHorizontal = 0 } = renderDayParams
    if (width && height) {
      const itemHeight = height
      const itemWidth = width + marginHorizontal * 2

      const layoutProvider = new LayoutProvider(
        () => 0,
        (type, dim) => {
          dim.width = itemWidth
          dim.height = itemHeight
        }
      )

      setLayout({ layoutProvider, itemHeight, itemWidth })
    }
  }, [renderDayParams])

  // Update data when props.data change
  useEffect(() => {
    const dataProvider = new DataProvider(
      (r1: DayItem, r2: DayItem) => !r1.date.isSame(r2.date, 'day')
    ).cloneWithRows(data)
    setDaysData({
      data,
      numDays: data.length,
      dataProvider,
    })
  }, [data])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutResetPositionId.current !== null) {
        clearTimeout(timeoutResetPositionId.current)
      }
    }
  }, [])

  const updateDays = useCallback(
    (prevVisStart: Moment, newStartDate: Moment) => {
      if (shiftingRef.current) {
        return
      }

      let _newStartDate = moment(newStartDate)
      if (minDate && _newStartDate.isBefore(minDate, 'day')) {
        _newStartDate = moment(minDate)
      }

      const newData: DayItem[] = []
      for (let i = 0; i < daysData.numDays; i++) {
        const date = _newStartDate.clone().add(i, 'days')
        if (maxDate && date.isAfter(maxDate, 'day')) {
          break
        }
        newData.push({ date })
      }

      // Prevent reducing range when the minDate - maxDate range is small.
      if (newData.length < (maxSimultaneousDays || 0)) {
        return
      }

      // Find the index to scroll to
      const scrollToIndex = newData.findIndex((item) => item.date.isSame(prevVisStart, 'day'))

      if (scrollToIndex !== -1 && rlvRef.current) {
        shiftingRef.current = true
        rlvRef.current.scrollToIndex(scrollToIndex, false)

        // Handle RecyclerListView's position reset
        timeoutResetPositionId.current = setTimeout(() => {
          if (rlvRef.current) {
            rlvRef.current.scrollToIndex(scrollToIndex, false)
          }
          shiftingRef.current = false
          timeoutResetPositionId.current = null
        }, 800)
      }

      setDaysData((prevDaysData) => ({
        ...prevDaysData,
        data: newData,
        numDays: newData.length,
        dataProvider: prevDaysData.dataProvider.cloneWithRows(newData),
      }))
    },
    [daysData.numDays, maxDate, maxSimultaneousDays, minDate]
  )

  const shiftDaysForward = useCallback(
    (visibleStartDate: Moment | null = visibleDates.visibleStartDate) => {
      if (!visibleStartDate) {
        console.warn('Cannot shift days forward: visibleStartDate is null.')
        return
      }

      const newStartDate = visibleStartDate
        .clone()
        .subtract(Math.floor(daysData.numDays / 3), 'days')
      updateDays(visibleStartDate, newStartDate)
    },
    [updateDays, visibleDates.visibleStartDate, daysData.numDays]
  )

  const shiftDaysBackward = useCallback(
    (visibleStartDate: Moment | null = visibleDates.visibleStartDate) => {
      if (!visibleStartDate) {
        console.warn('Cannot shift days backward: visibleStartDate is null.')
        return
      }

      const newStartDate = visibleStartDate
        .clone()
        .subtract(Math.floor((daysData.numDays * 2) / 3), 'days')
      updateDays(visibleStartDate, newStartDate)
    },
    [updateDays, visibleDates.visibleStartDate, daysData.numDays]
  )

  const scrollLeft = useCallback(() => {
    const { visibleStartIndex } = visibleDates
    if (visibleStartIndex === 0) return

    const newIndex = Math.max(visibleStartIndex - numVisibleItems, 0)
    rlvRef.current?.scrollToIndex(newIndex, true)
  }, [visibleDates.visibleStartIndex, numVisibleItems])

  // Function to scroll right
  const scrollRight = useCallback(() => {
    const { visibleStartIndex } = visibleDates
    const newIndex = visibleStartIndex + numVisibleItems
    if (newIndex >= daysData.numDays - 1) {
      rlvRef.current?.scrollToEnd(true)
      return
    }
    rlvRef.current?.scrollToIndex(newIndex, true)
  }, [visibleDates.visibleStartIndex, numVisibleItems, daysData.numDays])

  const scrollToDate = useCallback(
    (date: Moment | string | number) => {
      let targetDate = moment(date).subtract(Math.round(numVisibleItems / 2) - 1, 'days')

      if (minDate && targetDate.isBefore(minDate, 'day')) {
        targetDate = moment(minDate)
      } else if (maxDate && targetDate.isAfter(maxDate, 'day')) {
        targetDate = moment(maxDate)
      }

      const index = daysData.data.findIndex((item) => item.date.isSame(targetDate, 'day'))
      if (index !== -1 && rlvRef.current) {
        rlvRef.current.scrollToIndex(index, true)
      }
    },
    [daysData.data, maxDate, minDate, numVisibleItems]
  )

  useImperativeHandle(ref, () => ({
    scrollToDate,
    scrollLeft,
    scrollRight,
  }));


  const onVisibleIndicesChanged = useCallback(
    (all: number[], now: number[], notNow: number[]) => {
      if (!all.length) return

      const visibleStartIndex = all[0]
      const visibleStartDate = daysData.data[visibleStartIndex]?.date || moment()
      const visibleEndIndex = Math.min(
        visibleStartIndex + numVisibleItems - 1,
        daysData.numDays - 1
      )
      const visibleEndDateComputed = daysData.data[visibleEndIndex]?.date || moment()

      // Check for week or month changes
      if (
        !visibleDates.visibleStartDate ||
        !visibleDates.visibleEndDate ||
        !visibleStartDate.isSame(visibleDates.visibleStartDate, 'week') ||
        !visibleEndDateComputed.isSame(visibleDates.visibleEndDate, 'week') ||
        !visibleStartDate.isSame(visibleDates.visibleStartDate, 'month') ||
        !visibleEndDateComputed.isSame(visibleDates.visibleEndDate, 'month')
      ) {
        const visStart = visibleStartDate.clone()
        const visEnd = visibleEndDateComputed.clone()
        if (onWeekChanged) {
          onWeekChanged(visStart, visEnd)
        }
      }

      // Always update month/year for WeekSelectors
      if (updateMonthYear) {
        updateMonthYear(visibleStartDate, visibleEndDateComputed)
      }

      // Handle shifting
      if (visibleStartIndex === 0) {
        shiftDaysBackward(visibleStartDate)
      } else {
        const minEndOffset = daysData.numDays - numVisibleItems
        if (minEndOffset > numVisibleItems) {
          for (let index of all) {
            if (index > minEndOffset) {
              shiftDaysForward(visibleStartDate)
              break
            }
          }
        }
      }

      setVisibleDates({
        visibleStartDate,
        visibleEndDate: visibleEndDateComputed,
        visibleStartIndex,
      })
    },
    [
      daysData.data,
      daysData.numDays,
      numVisibleItems,
      onWeekChanged,
      shiftDaysBackward,
      shiftDaysForward,
      updateMonthYear,
      visibleDates.visibleEndDate,
      visibleDates.visibleStartDate,
    ]
  )

  // Function to handle scroll start
  const onScrollStartHandler = useCallback(() => {
    if (onWeekScrollStart && prevDates.prevStartDate && prevDates.prevEndDate) {
      onWeekScrollStart(prevDates.prevStartDate.clone(), prevDates.prevEndDate.clone())
    }
  }, [onWeekScrollStart, prevDates])

  // Function to handle scroll end
  const onScrollEndHandler = useCallback(() => {
    if (onWeekScrollEnd && visibleDates.visibleStartDate && visibleDates.visibleEndDate) {
      if (!visibleDates.visibleEndDate.isSame(prevDates.prevEndDate, 'day')) {
        onWeekScrollEnd(visibleDates.visibleStartDate.clone(), visibleDates.visibleEndDate.clone())
      }
    }
  }, [onWeekScrollEnd, visibleDates, prevDates.prevEndDate])

  const onScrollBeginDragHandler = useCallback(() => {
    if (!onWeekScrollStart && !onWeekScrollEnd) return;
  
    // Destructure 'data' from 'daysData'
    const { data } = daysData;
  
    // Destructure from 'visibleDates'
    const { visibleStartDate, visibleEndDate, visibleStartIndex } = visibleDates;
  
    // Compute 'visibleEndIndex' based on 'visibleStartIndex' and 'numVisibleItems'
    const visibleEndIndex = Math.min(
      visibleStartIndex + numVisibleItems - 1,
      daysData.numDays - 1
    );
  
    // Get the corresponding end date
    const visibleEndDateComputed = daysData.data[visibleEndIndex]?.date || moment();
  
    // Determine previous start date
    const prevStartDate = visibleStartDate
      ? visibleStartDate.clone()
      : (data[visibleStartIndex]?.date || moment());
  
    // Determine previous end date
    const prevEndDate = visibleEndDate
      ? visibleEndDate.clone()
      : (daysData.data[visibleEndIndex]?.date || moment());
  
    // Update previous dates state
    setPrevDates({
      prevStartDate,
      prevEndDate,
    });
  }, [
    daysData,
    onWeekScrollStart,
    onWeekScrollEnd,
    visibleDates.visibleStartDate,
    visibleDates.visibleEndDate,
    visibleDates.visibleStartIndex,
    numVisibleItems,
  ]);

  // Function to handle layout changes
  const onLayoutHandler = useCallback(
    (event: LayoutChangeEvent) => {
      const width = event.nativeEvent.layout.width
      setNumVisibleItems(Math.round(width / layout.itemWidth))
    },
    [layout.itemWidth]
  )

  const rowRenderer = useCallback(
    (type: number, dataItem: any, index: number, extendedState: any) => {
      return renderDay && renderDay({ ...dataItem, ...extendedState })
    },
    [renderDay]
  )

  if (!daysData.data || daysData.numDays === 0 || !layout.itemHeight) {
    return null
  }

  const pagingPropsEnabled = pagingEnabled
    ? {
        decelerationRate: 0,
        snapToInterval: layout.itemWidth * numVisibleItems,
      }
    : {}

  return (
    <View style={{ height: layout.itemHeight, flex: 1 }} onLayout={onLayoutHandler}>
      <RecyclerListView
        ref={rlvRef}
        layoutProvider={layout.layoutProvider}
        dataProvider={daysData.dataProvider}
        rowRenderer={rowRenderer}
        extendedState={renderDayParams}
        initialRenderIndex={initialRenderIndex}
        onVisibleIndicesChanged={onVisibleIndicesChanged}
        isHorizontal
        externalScrollView={externalScrollView}
        scrollViewProps={{
          showsHorizontalScrollIndicator: false,
          contentContainerStyle: { paddingRight: layout.itemWidth / 2 },
          onMomentumScrollBegin: onScrollStartHandler,
          onMomentumScrollEnd: onScrollEndHandler,
          onScrollBeginDrag: onScrollBeginDragHandler,
          ...pagingPropsEnabled,
        }}
      />
    </View>
  )
})

export default CalendarScroller
