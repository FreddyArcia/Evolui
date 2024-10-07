import React, { useState, useEffect, useRef } from 'react'
import { View } from 'react-native'
import PropTypes from 'prop-types'
import { RecyclerListView, DataProvider, LayoutProvider } from 'recyclerlistview'
import moment, { Moment } from 'moment'

// Define PropTypes for TypeScript support
interface CalendarItem {
  date: Moment
}

interface CalendarScrollerProps {
  data: CalendarItem[]
  initialRenderIndex?: number
  renderDay?: (props: any) => JSX.Element
  renderDayParams: any //PropTypes.object.isRequired
  minDate?: Moment
  maxDate?: Moment
  maxSimultaneousDays?: number
  updateMonthYear?: (start: moment.Moment, end: moment.Moment) => void
  onWeekChanged?: (start: moment.Moment, end: moment.Moment) => void
  onWeekScrollStart?: (start: moment.Moment, end: moment.Moment) => void
  onWeekScrollEnd?: (start: moment.Moment, end: moment.Moment) => void
  externalScrollView?: any
  pagingEnabled?: boolean
}

const CalendarScroller: React.FC<CalendarScrollerProps> = ({
  data = [],
  initialRenderIndex,
  renderDay,
  renderDayParams,
  minDate,
  maxDate,
  maxSimultaneousDays,
  updateMonthYear,
  onWeekChanged,
  onWeekScrollStart,
  onWeekScrollEnd,
  externalScrollView,
  pagingEnabled,
}) => {
  const [numDays, setNumDays] = useState(0)
  const [dataProvider, setDataProvider] = useState(new DataProvider((r1, r2) => r1 !== r2))
  const [layoutProvider, setLayoutProvider] = useState<LayoutProvider | null>(null)
  const [visibleStartDate, setVisibleStartDate] = useState(moment())
  const [visibleEndDate, setVisibleEndDate] = useState(moment())
  const [visibleStartIndex, setVisibleStartIndex] = useState(0)
  const [numVisibleItems, setNumVisibleItems] = useState(1)
  const [itemHeight, setItemHeight] = useState(renderDayParams.height)
  const [itemWidth, setItemWidth] = useState(
    renderDayParams.width + renderDayParams.marginHorizontal * 2
  )
  const [shifting, setShifting] = useState(false)

  const rlvRef = useRef<RecyclerListView<any, any>>(null)
  const timeoutResetPositionId = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    setNumDays(data.length)
    setDataProvider(dataProvider.cloneWithRows(data))
  }, [data])

  useEffect(() => {
    const newLayoutProvider = new LayoutProvider(
      () => 0, // only 1 view type
      (type, dim) => {
        dim.width = itemWidth
        dim.height = itemHeight
      }
    )
    setLayoutProvider(newLayoutProvider)
  }, [itemWidth, itemHeight])

  const updateDays = (prevVisStart: moment.Moment, newStartDate: moment.Moment) => {
    if (shifting) return;

    let _newStartDate = newStartDate.clone();
    if (minDate && newStartDate.isBefore(minDate, 'day')) {
      _newStartDate = moment(minDate);
    }

    const newData: CalendarItem[] = [];
    for (let i = 0; i < numDays; i++) {
      const date = _newStartDate.clone().add(i, 'days');
      if (maxDate && date.isAfter(maxDate, 'day')) break;
      newData.push({ date });
    }

    // Use a safe check for maxSimultaneousDays
    if (maxSimultaneousDays && newData.length < maxSimultaneousDays) return;

    const index = newData.findIndex((item) => item.date.isSame(prevVisStart, 'day'));
    if (index !== -1) {
      setShifting(true);
      rlvRef.current?.scrollToIndex(index, false);
      timeoutResetPositionId.current = setTimeout(() => {
        rlvRef.current?.scrollToIndex(index, false);
        setShifting(false);
      }, 800);
    }

    setDataProvider(dataProvider.cloneWithRows(newData));
  };

  const scrollLeft = () => {
    if (visibleStartIndex === 0) return
    const newIndex = Math.max(visibleStartIndex - numVisibleItems, 0)
    rlvRef.current?.scrollToIndex(newIndex, true)
  }

  const scrollRight = () => {
    const newIndex = visibleStartIndex + numVisibleItems
    if (newIndex >= numDays - 1) {
      rlvRef.current?.scrollToEnd(true)
      return
    }
    rlvRef.current?.scrollToIndex(newIndex, true)
  }

  const scrollToDate = (date: moment.Moment) => {
    let targetDate = moment(date).subtract(Math.round(numVisibleItems / 2) - 1, 'days')
    if (minDate && targetDate.isBefore(minDate, 'day')) {
      targetDate = minDate
    } else if (maxDate && targetDate.isAfter(maxDate, 'day')) {
      targetDate = maxDate
    }
    const index = data.findIndex((item) => item.date.isSame(targetDate, 'day'))
    if (index !== -1) {
      rlvRef.current?.scrollToIndex(index, true)
    }
  }

  const shiftDaysForward = (visibleStartDate: moment.Moment) => {
    const newStartDate = visibleStartDate.clone().subtract(Math.floor(numDays / 3), 'days')
    updateDays(visibleStartDate, newStartDate)
  }

  const shiftDaysBackward = (visibleStartDate: moment.Moment) => {
    const newStartDate = visibleStartDate.clone().add(Math.floor((numDays * 2) / 3), 'days')
    updateDays(visibleStartDate, newStartDate)
  }

  const onVisibleIndicesChanged = (all: number[], now: number[], notNow: number[]) => {
    const newVisibleStartIndex = all[0]
    const newVisibleStartDate = data[newVisibleStartIndex]?.date || moment()
    const newVisibleEndIndex = Math.min(newVisibleStartIndex + numVisibleItems - 1, data.length - 1)
    const newVisibleEndDate = data[newVisibleEndIndex]?.date || moment()

    if (onWeekChanged) {
      onWeekChanged(newVisibleStartDate.clone(), newVisibleEndDate.clone())
    }

    if (visibleStartIndex !== newVisibleStartIndex) {
        if (visibleStartIndex === 0) {
          shiftDaysBackward(newVisibleStartDate);
        } else {
          const minEndOffset = numDays - numVisibleItems;
          if (minEndOffset > numVisibleItems && all.some((index) => index > minEndOffset)) {
            shiftDaysForward(newVisibleStartDate);
          }
        }
  
        setVisibleStartDate(newVisibleStartDate);
        setVisibleEndDate(newVisibleEndDate);
        setVisibleStartIndex(newVisibleStartIndex);
      }
  }

  const onLayout = (event: any) => {
    const width = event.nativeEvent.layout.width
    const newNumVisibleItems = Math.round(width / itemWidth)
    setNumVisibleItems(newNumVisibleItems)
  }

  const rowRenderer = (type: any, data: CalendarItem, i: number, extState: any) => {
    return renderDay && renderDay({ ...data, ...extState })
  }

  useEffect(() => {
    return () => {
      if (timeoutResetPositionId.current) {
        clearTimeout(timeoutResetPositionId.current)
      }
    }
  }, [])

  if (!data.length || !itemHeight) {
    return null
  }

  const pagingProps = pagingEnabled
    ? {
        decelerationRate: 0,
        snapToInterval: itemWidth * numVisibleItems,
      }
    : {}

  return (
    <View style={{ height: itemHeight, flex: 1 }} onLayout={onLayout}>
      <RecyclerListView
        ref={rlvRef}
        layoutProvider={layoutProvider}
        dataProvider={dataProvider}
        rowRenderer={rowRenderer}
        extendedState={renderDayParams}
        initialRenderIndex={initialRenderIndex}
        onVisibleIndicesChanged={onVisibleIndicesChanged}
        isHorizontal
        externalScrollView={externalScrollView}
        scrollViewProps={{
          showsHorizontalScrollIndicator: false,
          contentContainerStyle: { paddingRight: itemWidth / 2 },
          ...pagingProps,
        }}
      />
    </View>
  )
}

export default CalendarScroller
