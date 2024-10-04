import React, { useState, useEffect, useRef } from "react";
import { View } from "react-native";
import PropTypes from "prop-types";
import { RecyclerListView, DataProvider, LayoutProvider } from "recyclerlistview";
import moment from "moment";

interface CalendarScollerProps {

}

const CalendarScroller = ({
  data,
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
}: Ca) => {
  const [state, setState] = useState({
    layoutProvider: null,
    itemHeight: null,
    itemWidth: null,
    dataProvider: new DataProvider((r1, r2) => r1 !== r2).cloneWithRows(data),
    data: data,
    numDays: data.length,
    numVisibleItems: 1,
    visibleStartIndex: 0,
    visibleStartDate: moment(),
    visibleEndDate: moment(),
    prevStartDate: null,
    prevEndDate: null,
  });

  const rlvRef = useRef(null);
  const timeoutResetPositionId = useRef(null);
  const shifting = useRef(false);

  const updateLayout = (renderDayParams) => {
    const itemHeight = renderDayParams.height;
    const itemWidth = renderDayParams.width + renderDayParams.marginHorizontal * 2;

    const layoutProvider = new LayoutProvider(
      () => 0, // only 1 view type
      (type, dim) => {
        dim.width = itemWidth;
        dim.height = itemHeight;
      }
    );

    return { layoutProvider, itemHeight, itemWidth };
  };

  const updateDaysData = (data) => ({
    data,
    numDays: data.length,
    dataProvider: state.dataProvider.cloneWithRows(data),
  });

  const scrollLeft = () => {
    if (state.visibleStartIndex === 0) {
      return;
    }
    const newIndex = Math.max(state.visibleStartIndex - state.numVisibleItems, 0);
    rlvRef.current.scrollToIndex(newIndex, true);
  };

  const scrollRight = () => {
    const newIndex = state.visibleStartIndex + state.numVisibleItems;
    if (newIndex >= state.numDays - 1) {
      rlvRef.current.scrollToEnd(true); // scroll to the very end, including padding
      return;
    }
    rlvRef.current.scrollToIndex(newIndex, true);
  };

  const scrollToDate = (date) => {
    let targetDate = moment(date).subtract(Math.round(state.numVisibleItems / 2) - 1, "days");

    // Falls back to min or max date when the given date exceeds the available dates
    if (minDate && targetDate.isBefore(minDate, "day")) {
      targetDate = minDate;
    } else if (maxDate && targetDate.isAfter(maxDate, "day")) {
      targetDate = maxDate;
    }

    for (let i = 0; i < state.data.length; i++) {
      if (state.data[i].date.isSame(targetDate, "day")) {
        rlvRef.current?.scrollToIndex(i, true);
        break;
      }
    }
  };

  const shiftDaysForward = (visibleStartDate) => {
    const prevVisStart = visibleStartDate.clone();
    const newStartDate = prevVisStart.clone().subtract(Math.floor(state.numDays / 3), "days");
    updateDays(prevVisStart, newStartDate);
  };

  const shiftDaysBackward = (visibleStartDate) => {
    const prevVisStart = visibleStartDate.clone();
    const newStartDate = prevVisStart.clone().subtract(Math.floor(state.numDays * 2 / 3), "days");
    updateDays(prevVisStart, newStartDate);
  };

  const updateDays = (prevVisStart, newStartDate) => {
    if (shifting.current) {
      return;
    }
    const data = [];
    let _newStartDate = newStartDate;
    if (minDate && newStartDate.isBefore(minDate, "day")) {
      _newStartDate = moment(minDate);
    }
    for (let i = 0; i < state.numDays; i++) {
      let date = _newStartDate.clone().add(i, "days");
      if (maxDate && date.isAfter(maxDate, "day")) {
        break;
      }
      data.push({ date });
    }
    // Prevent reducing range when the minDate - maxDate range is small.
    if (data.length < maxSimultaneousDays) {
      return;
    }

    for (let i = 0; i < data.length; i++) {
      if (data[i].date.isSame(prevVisStart, "day")) {
        shifting.current = true;
        rlvRef.current.scrollToIndex(i, false);
        timeoutResetPositionId.current = setTimeout(() => {
          timeoutResetPositionId.current = null;
          rlvRef.current.scrollToIndex(i, false);
          shifting.current = false; // debounce
        }, 800);
        break;
      }
    }
    setState((prev) => ({
      ...prev,
      data,
      dataProvider: prev.dataProvider.cloneWithRows(data),
    }));
  };

  const onVisibleIndicesChanged = (all) => {
    const { data, numDays, numVisibleItems } = state;
    const visibleStartIndex = all[0];
    const visibleStartDate = data[visibleStartIndex] ? data[visibleStartIndex].date : moment();
    const visibleEndIndex = Math.min(visibleStartIndex + numVisibleItems - 1, data.length - 1);
    const visibleEndDate = data[visibleEndIndex] ? data[visibleEndIndex].date : moment();

    // Fire month/year update on both week and month changes.
    if (!state.visibleStartDate || !state.visibleEndDate ||
      !visibleStartDate.isSame(state.visibleStartDate, "week") ||
      !visibleEndDate.isSame(state.visibleEndDate, "week") ||
      !visibleStartDate.isSame(state.visibleStartDate, "month") ||
      !visibleEndDate.isSame(state.visibleEndDate, "month")) {
      const visStart = visibleStartDate && visibleStartDate.clone();
      const visEnd = visibleEndDate && visibleEndDate.clone();
      onWeekChanged && onWeekChanged(visStart, visEnd);
    }

    updateMonthYear && updateMonthYear(visibleStartDate, visibleEndDate);

    if (visibleStartIndex === 0) {
      shiftDaysBackward(visibleStartDate);
    } else {
      const minEndOffset = numDays - numVisibleItems;
      if (minEndOffset > numVisibleItems) {
        for (let a of all) {
          if (a > minEndOffset) {
            shiftDaysForward(visibleStartDate);
            break;
          }
        }
      }
    }
    setState((prev) => ({
      ...prev,
      visibleStartDate,
      visibleEndDate,
      visibleStartIndex,
    }));
  };

  const onScrollStart = () => {
    const { onWeekScrollStart } = props;
    const { prevStartDate, prevEndDate } = state;

    if (onWeekScrollStart && prevStartDate && prevEndDate) {
      onWeekScrollStart(prevStartDate.clone(), prevEndDate.clone());
    }
  };

  const onScrollEnd = () => {
    const { onWeekScrollEnd } = props;
    const { visibleStartDate, visibleEndDate, prevEndDate } = state;

    if (onWeekScrollEnd && visibleStartDate && visibleEndDate) {
      if (!visibleEndDate.isSame(prevEndDate, "day")) {
        onWeekScrollEnd(visibleStartDate.clone(), visibleEndDate.clone());
      }
    }
  };

  const onScrollBeginDrag = () => {
    const { onWeekScrollStart, onWeekScrollEnd } = props;
    if (!onWeekScrollStart && !onWeekScrollEnd) {
      return;
    }
    const { data, visibleStartDate, visibleEndDate, visibleStartIndex } = state;
    const prevStartDate = visibleStartDate || (data[visibleStartIndex] ? data[visibleStartIndex].date : moment());
    const prevEndDate = visibleEndDate || (data[visibleStartIndex + state.numVisibleItems - 1] ? data[visibleStartIndex + state.numVisibleItems - 1].date : moment());

    setState((prev) => ({
      ...prev,
      prevStartDate,
      prevEndDate,
    }));
  };

  const onLayout = (event) => {
    let width = event.nativeEvent.layout.width;
    setState((prev) => ({
      ...prev,
      numVisibleItems: Math.round(width / prev.itemWidth),
    }));
  };

  const rowRenderer = (type, data, i) => {
    return renderDay && renderDay({ ...data, ...state });
  };

  useEffect(() => {
    setState((prev) => ({
      ...prev,
      ...updateLayout(renderDayParams),
      ...updateDaysData(data),
    }));
  }, [renderDayParams, data]);

  useEffect(() => {
    return () => {
      if (timeoutResetPositionId.current) {
        clearTimeout(timeoutResetPositionId.current);
        timeoutResetPositionId.current = null;
      }
    };
  }, []);

  if (!state.data || state.numDays === 0 || !state.itemHeight) {
    return null;
  }

  const pagingProps = pagingEnabled ? {
    decelerationRate: 0,
    snapToInterval: state.itemWidth * state.numVisibleItems,
  } : {};

  return (
    <View
      style={{ height: state.itemHeight, flex: 1 }}
      onLayout={onLayout}
    >
      <RecyclerListView
        ref={rlvRef}
        layoutProvider={state.layoutProvider}
        dataProvider={state.dataProvider}
        rowRenderer={rowRenderer}
        extendedState={renderDayParams}
        initialRenderIndex={initialRenderIndex}
        onVisibleIndicesChanged={onVisibleIndicesChanged}
        isHorizontal
        externalScrollView={externalScrollView}
        scrollViewProps={{
          showsHorizontalScrollIndicator: false,
          contentContainerStyle: { paddingRight: state.itemWidth / 2 },
          onMomentumScrollBegin: onScrollStart,
          onMomentumScrollEnd: onScrollEnd,
          onScrollBeginDrag: onScrollBeginDrag,
          ...pagingProps,
        }}
      />
    </View>
  );
};

CalendarScroller.propTypes = {
  data: PropTypes.array.isRequired,
  initialRenderIndex: PropTypes.number,
  renderDay: PropTypes.func,
  renderDayParams: PropTypes.object.isRequired,
  minDate: PropTypes.any,
  maxDate: PropTypes.any,
  maxSimultaneousDays: PropTypes.number,
  updateMonthYear: PropTypes.func,
  onWeekChanged: PropTypes.func,
  onWeekScrollStart: PropTypes.func,
  onWeekScrollEnd: PropTypes.func,
  externalScrollView: PropTypes.func,
  pagingEnabled: PropTypes.bool,
};

CalendarScroller.defaultProps = {
  data: [],
  renderDayParams: {},
};

export default CalendarScroller;
