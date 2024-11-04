import { throttle } from 'lodash'
import moment from 'moment'
import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { LayoutChangeEvent, View } from 'react-native'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

type RenderDayFunction = (data: any) => React.ReactElement

interface CalendarScrollerProps {
  data: any[] //PropTypes.array.isRequired,
  initialRenderIndex?: number //PropTypes.number,
  renderDay?: RenderDayFunction //PropTypes.func,
  renderDayParams: any //PropTypes.object.isRequired,
  minDate?: any //PropTypes.any,
  maxDate?: any //PropTypes.any,
  maxSimultaneousDays?: number //PropTypes.number,
  updateMonthYear?: any //PropTypes.func,
  onWeekChanged?: any //PropTypes.func,
  onWeekScrollStart?: any //PropTypes.func,
  onWeekScrollEnd?: any //PropTypes.func,
  externalScrollView?: any //PropTypes.func,
  pagingEnabled?: boolean //PropTypes.bool
}

const CalendarScroller = forwardRef<RecyclerListView<any, any>, CalendarScrollerProps>(
  (
    {
      data = [],
      initialRenderIndex = 0,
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
    },
    ref
  ) => {
    // References
    const shifting = useRef<boolean>(false)
    const timeoutResetPositionId = useRef<ReturnType<typeof setTimeout> | null>(null)
    const rlvRef = useRef<RecyclerListView<any, any> | null>(null)

    // Refs to store previous start and end dates
    const prevStartDateRef = useRef<any | null>(null)
    const prevEndDateRef = useRef<any | null>(null)

    const dataProviderRef = useRef(new DataProvider((r1, r2) => r1 !== r2))

    //Memoize the itemWidth based on renderDayParams
    const itemWidth = useMemo(() => {
      return renderDayParams.width + renderDayParams.marginHorizontal * 2
    }, [renderDayParams.width, renderDayParams.marginHorizontal])

    // Memoize the itemHeight based on renderDayParams
    const itemHeight = useMemo(() => {
      return renderDayParams.height
    }, [renderDayParams.height])

    // Memoize the layoutProvider based on itemWidth and itemHeight
    const layoutProvider = useMemo(() => {
      return new LayoutProvider(
        () => 0, // Only one view type
        (type, dim) => {
          dim.width = itemWidth
          dim.height = itemHeight
        }
      )
    }, [itemWidth, itemHeight])

    // State for itemWidth, itemHeight, and dataProvider
    const [dataProvider, setDataProvider] = useState(() =>
      new DataProvider((r1, r2) => r1 !== r2).cloneWithRows(data)
    )

    useEffect(() => {
      const currentData = dataProvider.getAllData()

      const isDataChanged =
        data.length !== currentData.length ||
        !data.every((item, index) => item.id === currentData[index]?.id)

      if (isDataChanged) {
        setDataProvider(new DataProvider((r1: any, r2: any) => r1.id !== r2.id).cloneWithRows(data))
      }
    }, [data, dataProvider])

    //State
    const [numVisibleItems, setNumVisibleItems] = useState<number>(1)
    const [visibleStartIndex, setVisibleStartIndex] = useState<number>(initialRenderIndex)
    const [visibleStartDate, setVisibleStartDate] = useState<any>(
      data[initialRenderIndex]?.date.clone() || moment()
    )
    const [visibleEndDate, setVisibleEndDate] = useState<any>(
      data[initialRenderIndex]?.date.clone() || moment()
    )

    useEffect(() => {
      prevStartDateRef.current = visibleStartDate.clone()
      prevEndDateRef.current = visibleEndDate.clone()
    }, [visibleStartDate, visibleEndDate])

    const throttledUpdateDates = useMemo(() => throttle((startIdx, endIdx) => {
      const newVisibleStartDate = data[startIdx] ? data[startIdx].date.clone() : moment();
      const newVisibleEndDate = data[endIdx] ? data[endIdx].date.clone() : moment();
  
      setVisibleStartDate(newVisibleStartDate);
      setVisibleEndDate(newVisibleEndDate);
  
      if (onWeekChanged) {
        onWeekChanged(newVisibleStartDate, newVisibleEndDate);
      }
  
      if (updateMonthYear) {
        updateMonthYear(newVisibleStartDate, newVisibleEndDate);
      }
    }, 300), [data, onWeekChanged, updateMonthYear]);

    useEffect(() => {
      const currentData = dataProvider.getAllData()
      const currentItemWidth = renderDayParams.width + renderDayParams.marginHorizontal * 2
      const currentItemHeight = renderDayParams.height

      // Only update when there's a change in dimensions or data
      if (
        currentItemWidth !== itemWidth ||
        currentItemHeight !== itemHeight ||
        data.length !== currentData.length ||
        !data.every((item, index) => item.id === currentData[index]?.id)
      ) {
        // Update layoutProvider or dataProvider if necessary
        if (currentItemWidth !== itemWidth || currentItemHeight !== itemHeight) {
          // Update layoutProvider
        }

        // Only update dataProvider if the data has changed
        if (
          data.length !== currentData.length ||
          !data.every((item, index) => item.id === currentData[index]?.id)
        ) {
          setDataProvider(
            new DataProvider((r1: any, r2: any) => r1.id !== r2.id).cloneWithRows(data)
          )
        }
      }
    }, [renderDayParams, data, itemWidth, itemHeight])

    useEffect(() => {
      const currentData = dataProvider.getAllData()
      if (
        data.length !== currentData.length ||
        !data.every((item, index) => item.id === currentData[index]?.id)
      ) {
        setDataProvider(new DataProvider((r1: any, r2: any) => r1.id !== r2.id).cloneWithRows(data))
      }
    }, [data])

    // Scroll Callbacks (Fixed)
    const onScrollStart = useCallback(() => {
      if (onWeekScrollStart && prevStartDateRef.current && prevEndDateRef.current) {
        onWeekScrollStart(prevStartDateRef.current.clone(), prevEndDateRef.current.clone())
      }
    }, [onWeekScrollStart])

    const onScrollEnd = useCallback(() => {
      if (onWeekScrollEnd && visibleStartDate && visibleEndDate && prevEndDateRef.current) {
        if (!visibleEndDate.isSame(prevEndDateRef.current, 'day')) {
          onWeekScrollEnd(visibleStartDate.clone(), visibleEndDate.clone())
        }
      }
    }, [onWeekScrollEnd, visibleStartDate, visibleEndDate])

    const visibleEndIndex = useMemo(() => {
      return Math.min(visibleStartIndex + numVisibleItems - 1, data.length - 1)
    }, [visibleStartIndex, numVisibleItems, data.length])

    const onScrollBeginDrag = useCallback(() => {
      const prevStartDate = visibleStartDate
        ? visibleStartDate.clone()
        : data[visibleStartIndex]
          ? data[visibleStartIndex].date.clone()
          : moment()

      const prevEndDate = visibleEndDate
        ? visibleEndDate.clone()
        : data[visibleEndIndex]
          ? data[visibleEndIndex].date.clone()
          : moment()

      prevStartDateRef.current = prevStartDate
      prevEndDateRef.current = prevEndDate
    }, [visibleStartDate, visibleEndDate, visibleStartIndex, visibleEndIndex, data])

    // Cleanup Effect
    useEffect(() => {
      return () => {
        if (timeoutResetPositionId.current) {
          clearTimeout(timeoutResetPositionId.current)
        }
      }
    }, [])

    // Cleanup Effect equivalent to componentWillUnmount
    useEffect(() => {
      return () => {
        if (timeoutResetPositionId.current) {
          clearTimeout(timeoutResetPositionId.current)
        }
      }
    }, [])

    const updateDays = useCallback(
      (prevVisStart: any, newStartDate: any) => {
        if (shifting.current) {
          return
        }

        shifting.current = true

        let _newStartDate = newStartDate.clone()
        if (minDate && _newStartDate.isBefore(moment(minDate), 'day')) {
          _newStartDate = moment(minDate)
        }

        const newData: any[] = []
        for (let i = 0; i < (maxSimultaneousDays || 7); i++) {
          const date = _newStartDate.clone().add(i, 'days')
          if (maxDate && date.isAfter(moment(maxDate), 'day')) {
            break
          }
          newData.push({ id: date.valueOf(), date })
        }

        if (newData.length < (maxSimultaneousDays || 7)) {
          shifting.current = false
          return
        }

        const targetIndex = newData.findIndex((item) => item.date.isSame(prevVisStart, 'day'))
        if (targetIndex !== -1) {
          rlvRef.current?.scrollToIndex(targetIndex, false)

          timeoutResetPositionId.current = setTimeout(() => {
            timeoutResetPositionId.current = null
            rlvRef.current?.scrollToIndex(targetIndex, false)
            shifting.current = false
          }, 800)
        }

        dataProviderRef.current = new DataProvider(
          (r1: any, r2: any) => r1.id !== r2.id
        ).cloneWithRows(newData)
        setVisibleStartIndex(0)
        setVisibleStartDate(newData[0]?.date.clone() || moment())
        setVisibleEndDate(newData[newData.length - 1]?.date.clone() || moment())
      },
      [minDate, maxDate, maxSimultaneousDays]
    )

    // Shifting logic
    const shiftDaysForward = useCallback(() => {
      if (shifting.current) return

      const prevVisStart = visibleStartDate.clone()
      const daysToSubtract = Math.floor(data.length / 3)
      const newStartDate = prevVisStart.clone().subtract(daysToSubtract, 'days')
      updateDays(prevVisStart, newStartDate)
    }, [visibleStartDate, data.length, updateDays])

    const shiftDaysBackward = useCallback(() => {
      if (shifting.current) return

      const prevVisStart = visibleStartDate.clone()
      const daysToSubtract = Math.floor(data.length / 3)
      const newStartDate = prevVisStart.clone().subtract(daysToSubtract, 'days')
      updateDays(prevVisStart, newStartDate)
    }, [visibleStartDate, data.length, updateDays])

    // Visible indices callback
    const onVisibleIndicesChangedCallback = useCallback((all, now, notNow) => {
      const visibleStartIdx = now[0];
      const visibleEndIdx = Math.min(visibleStartIdx + numVisibleItems - 1, data.length - 1);
  
      throttledUpdateDates(visibleStartIdx, visibleEndIdx);
    }, [numVisibleItems, data, throttledUpdateDates]);

    const onLayout = useCallback(
      (event: LayoutChangeEvent) => {
        const { width } = event.nativeEvent.layout
        const calculatedNumVisibleItems = Math.round(width / itemWidth)
        setNumVisibleItems(calculatedNumVisibleItems)
      },
      [itemWidth]
    )

    const rowRenderer = useCallback(
      (type: number, data: any, index: number, extState: any) => {
        const mergedProps = { ...data, ...extState }
        return renderDay && renderDay(mergedProps)
      },
      [renderDay]
    )

    // Implementing the scrollLeft function
    const scrollLeft = useCallback(() => {
      if (visibleStartIndex === 0) return
      const newIndex = Math.max(visibleStartIndex - numVisibleItems, 0)
      rlvRef.current?.scrollToIndex(newIndex, true)
    }, [visibleStartIndex, numVisibleItems])

    // Implementing the scrollRight function (Optional)
    const scrollRight = useCallback(() => {
      const newIndex = visibleStartIndex + numVisibleItems
      if (newIndex >= data.length - 1) {
        rlvRef.current?.scrollToEnd(true)
        return
      }
      rlvRef.current?.scrollToIndex(newIndex, true)
    }, [visibleStartIndex, numVisibleItems, data.length])

    const scrollToDate = useCallback(
      (date: any) => {
        const inputDate = moment(date)
        let targetDate = inputDate.clone().subtract(Math.round(numVisibleItems / 2) - 1, 'days')

        if (minDate && targetDate.isBefore(moment(minDate), 'day')) {
          targetDate = moment(minDate)
        }

        if (maxDate && targetDate.isAfter(moment(maxDate), 'day')) {
          targetDate = moment(maxDate)
        }

        const targetIndex = data.findIndex((item) => item.date.isSame(targetDate, 'day'))

        if (targetIndex !== -1) {
          rlvRef.current?.scrollToIndex(targetIndex, true)
        } else {
          console.warn('Target date not found in data.')
        }
      },
      [numVisibleItems, data, minDate, maxDate]
    )

    return (
      <View style={{ height: renderDayParams.height, flex: 1 }} onLayout={onLayout}>
        {data && data.length > 0 && renderDayParams.height ? (
          <RecyclerListView
            ref={rlvRef}
            layoutProvider={layoutProvider}
            dataProvider={dataProvider}
            rowRenderer={rowRenderer}
            extendedState={renderDayParams}
            initialRenderIndex={initialRenderIndex}
            onVisibleIndicesChanged={onVisibleIndicesChangedCallback}
            isHorizontal
            externalScrollView={externalScrollView}
            scrollViewProps={{
              showsHorizontalScrollIndicator: false,
              contentContainerStyle: { paddingRight: renderDayParams.width / 2 },
              onMomentumScrollBegin: onScrollStart,
              onMomentumScrollEnd: onScrollEnd,
              onScrollBeginDrag: onScrollBeginDrag,
              decelerationRate: pagingEnabled ? 0 : 'fast', // Use fast scrolling when paging is false
              ...(pagingEnabled
                ? {
                    snapToInterval:
                      (renderDayParams.width + renderDayParams.marginHorizontal * 2) *
                      numVisibleItems,
                  }
                : {}),
            }}
          />
        ) : null}
      </View>
    )
  }
)

export default CalendarScroller
