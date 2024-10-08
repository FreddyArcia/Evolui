import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react'
import { View, Text } from 'react-native'
import { RecyclerListView, DataProvider, LayoutProvider } from 'recyclerlistview'
import moment from 'moment'

const debounce = (func, delay) => {
  let timeout
  return (...args) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), delay)
  }
}

type RLVRef = RecyclerListView<any, any> | null

interface CalendarScrollerProps {
  data: any[]
  initialRenderIndex?: number
  renderDay?: any
  renderDayParams: any
  minDate?: any
  maxDate?: any
  maxSimultaneousDays?: number
  updateMonthYear?: any
  onWeekChanged?: any
  onWeekScrollStart?: any
  onWeekScrollEnd?: any
  externalScrollView?: any
  pagingEnabled?: boolean
}

const CalendarScroller = forwardRef(
  (
    {
      data = [],
      initialRenderIndex,
      renderDay,
      renderDayParams,
      minDate,
      maxDate,
      maxSimultaneousDays = 7,
      updateMonthYear,
      onWeekChanged,
      onWeekScrollStart,
      onWeekScrollEnd,
      externalScrollView,
      pagingEnabled,
    }: CalendarScrollerProps,
    ref
  ) => {
    const rlvRef = useRef<RLVRef>(null)
    const shifting = useRef(false)
    const [layoutProvider, setLayoutProvider] = useState<LayoutProvider | null>(null)
    const [dataProvider, setDataProvider] = useState(
      new DataProvider((r1, r2) => r1 !== r2).cloneWithRows(data)
    )
    const [visibleStartDate, setVisibleStartDate] = useState(moment())
    const [numVisibleItems, setNumVisibleItems] = useState(1)
    const [currentIndex, setCurrentIndex] = useState(initialRenderIndex || 0) // Track current visible index
    const timeoutResetPositionId = useRef(null)

    // Update layout provider whenever renderDayParams change
    useEffect(() => {
      const itemHeight = renderDayParams?.height || 100
      const marginHorizontal = renderDayParams?.marginHorizontal || 0
      const itemWidth = (renderDayParams?.width || 100) + marginHorizontal * 2

      const newLayoutProvider = new LayoutProvider(
        () => 0, // Only 1 view type
        (type, dim) => {
          dim.width = itemWidth
          dim.height = itemHeight
        }
      )
      setLayoutProvider(newLayoutProvider)
    }, [renderDayParams])

    // Update DataProvider when data changes
    useEffect(() => {
      if (!shifting.current) {
        setDataProvider(new DataProvider((r1, r2) => r1 !== r2).cloneWithRows(data))
      }
    }, [data])

    // Cleanup on unmount
    useEffect(() => {
      return () => {
        if (timeoutResetPositionId.current !== null) {
          clearTimeout(timeoutResetPositionId.current)
        }
      }
    }, [])

    // Scroll to specific date
    const scrollToDate = (date) => {
      let targetDate = moment(date).startOf('week') // Ensure we start at the beginning of the week
      if (minDate && targetDate.isBefore(minDate, 'day')) {
        targetDate = minDate
      } else if (maxDate && targetDate.isAfter(maxDate, 'day')) {
        targetDate = maxDate
      }

      for (let i = 0; i < data.length; i++) {
        if (data[i].date.isSame(targetDate, 'day')) {
          rlvRef.current?.scrollToIndex(i, true)
          break
        }
      }
    }

    // Shift days forward or backward when the end or beginning of the list is reached
    const shiftDays = (direction) => {
      const visibleStartDateClone = visibleStartDate.clone()
      const shiftAmount = direction === 'forward' ? 7 : -7 // Always shift by a week (7 days)
      const newStartDate = visibleStartDateClone.clone().add(shiftAmount, 'days')

      const shiftedData = []
      let updatedStartDate = newStartDate.startOf('week') // Ensure the shift also starts at the week beginning
      if (minDate && newStartDate.isBefore(minDate, 'day')) {
        updatedStartDate = moment(minDate).startOf('week')
      }
      for (let i = 0; i < data.length; i++) {
        let date = updatedStartDate.clone().add(i, 'days')
        if (maxDate && date.isAfter(maxDate, 'day')) {
          break
        }
        shiftedData.push({ date })
      }

      // Update DataProvider and maintain previous visible date
      if (shiftedData.length >= maxSimultaneousDays) {
        setDataProvider(new DataProvider((r1, r2) => r1 !== r2).cloneWithRows(shiftedData))
      }
    }

    // Track visible indices and manage infinite scrolling
    const onVisibleIndicesChanged = debounce((all) => {
      const visibleStartIndex = all[0]
      const newVisibleStartDate = data[visibleStartIndex]?.date || moment()

      setVisibleStartDate(newVisibleStartDate)

      // Fire week or month change events
      if (onWeekChanged) {
        onWeekChanged(
          newVisibleStartDate.clone(),
          newVisibleStartDate.clone().add(numVisibleItems - 1, 'days')
        )
      }
      if (updateMonthYear) {
        updateMonthYear(
          newVisibleStartDate.clone(),
          newVisibleStartDate.clone().add(numVisibleItems - 1, 'days')
        )
      }

      // Handle infinite scrolling at start or end of list
      if (visibleStartIndex === 0) {
        shiftDays('backward')
      } else if (visibleStartIndex >= data.length - numVisibleItems) {
        shiftDays('forward')
      }

      setCurrentIndex(visibleStartIndex)
    }, 100) // Debounce added to reduce state updates during rapid scrolling

    // Handle layout changes
    const onLayout = (event) => {
      const width = event.nativeEvent.layout.width
      setNumVisibleItems(7) // Always show 7 items when pagingEnabled is true
    }

    // Expose scrollToDate for external use
    useImperativeHandle(ref, () => ({
      scrollToDate,
    }))

    if (!layoutProvider) return null // Ensure LayoutProvider is set before rendering

    // Snapping logic when pagingEnabled is true
    const pagingProps = pagingEnabled
      ? {
          decelerationRate: 'fast',
          snapToInterval: renderDayParams?.width * 7, // Snap to full weeks (7 days)
        }
      : {}

    return (
      <View style={{ height: renderDayParams?.height || 100, flex: 1 }} onLayout={onLayout}>
        <RecyclerListView
          ref={rlvRef}
          layoutProvider={layoutProvider}
          dataProvider={dataProvider}
          rowRenderer={(type, data) => (
            <View
              style={{
                width:
                  (renderDayParams?.width || 100) + (renderDayParams?.marginHorizontal || 0) * 2,
                height: renderDayParams?.height || 100,
                marginHorizontal: renderDayParams?.marginHorizontal || 0,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: renderDayParams?.backgroundColor || 'transparent',
              }}
            >
              {renderDay ? (
                renderDay({ ...data, ...renderDayParams })
              ) : (
                <Text>{data.date.format('YYYY-MM-DD')}</Text>
              )}
            </View>
          )}
          initialRenderIndex={Math.floor((initialRenderIndex || 0) / 7) * 7} // Ensure we start at the beginning of a week
          onVisibleIndicesChanged={onVisibleIndicesChanged}
          isHorizontal
          externalScrollView={externalScrollView}
          scrollViewProps={{
            showsHorizontalScrollIndicator: false,
            contentContainerStyle: { paddingRight: (renderDayParams?.width || 100) / 2 },
            ...pagingProps,
          }}
        />
      </View>
    )
  }
)

export default CalendarScroller
