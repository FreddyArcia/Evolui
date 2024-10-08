// CalendarScroller.tsx

import React, {
    useState,
    useEffect,
    useRef,
    useCallback,
    forwardRef,
    useImperativeHandle,
  } from "react";
  import {
    View,
    Text,
    LayoutChangeEvent,
    StyleSheet,
  } from "react-native";
  import PropTypes from "prop-types";
  import {
    RecyclerListView,
    DataProvider,
    LayoutProvider,
  } from "recyclerlistview";
  import moment, { Moment } from "moment";
  
  // Debounce utility with generics for type safety
  const debounce = <T extends (...args: any[]) => any>(
    func: T,
    delay: number
  ): ((...args: Parameters<T>) => void) => {
    let timeout: ReturnType<typeof setTimeout> | null;
    return (...args: Parameters<T>) => {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), delay);
    };
  };
  
  // Define the type for methods exposed via ref
  export interface CalendarScrollerHandles {
    scrollToDate: (date: Date) => void;
  }
  
  // Define the props interface
  interface CalendarScrollerProps {
    data: { date: Moment }[];
    initialRenderIndex?: number;
    renderDay?: (props: any) => React.ReactNode;
    renderDayParams:any /* {
      height: number;
      width: number;
      marginHorizontal?: number;
      [key: string]: any;
    }; */
    minDate?: Moment;
    maxDate?: Moment;
    maxSimultaneousDays?: number;
    updateMonthYear?: (month: number, year: number) => void;
    onWeekChanged?: (
      startDate: Moment | undefined,
      endDate: Moment | undefined
    ) => void;
    onWeekScrollStart?: () => void;
    onWeekScrollEnd?: () => void;
    externalScrollView?: any;
    pagingEnabled?: boolean;
  }
  
  const CalendarScroller: React.ForwardRefRenderFunction<
    CalendarScrollerHandles,
    CalendarScrollerProps
  > = (
    {
      data = [],
      initialRenderIndex = 0,
      renderDay,
      renderDayParams,
      minDate,
      maxDate,
      maxSimultaneousDays = 1000,
      updateMonthYear,
      onWeekChanged,
      onWeekScrollStart,
      onWeekScrollEnd,
      externalScrollView,
      pagingEnabled = false,
    },
    ref
  ) => {
    // Refs
    const rlvRef = useRef<RecyclerListView<any, any> | null>(null);
    const shiftingRef = useRef<boolean>(false);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
    // Initialize DataProvider
    const dataProvider = useRef(
      new DataProvider((r1: { date: Moment }, r2: { date: Moment }) =>
        !r1.date.isSame(r2.date, "day")
      )
    ).current;
  
    // State
    const [calendarData, setCalendarData] = useState<{ date: Moment }[]>(data);
    const [currentDataProvider, setCurrentDataProvider] = useState(
      dataProvider.cloneWithRows(data)
    );
    const [layoutProvider, setLayoutProvider] = useState<LayoutProvider | null>(
      null
    );
    const [itemWidth, setItemWidth] = useState<number>(0);
    const [itemHeight, setItemHeight] = useState<number>(0);
    const [numVisibleItems, setNumVisibleItems] = useState<number>(1);
    const [visibleDates, setVisibleDates] = useState<{
      visibleStartDate: Moment | null;
      visibleEndDate: Moment | null;
      visibleStartIndex: number;
    }>({
      visibleStartDate: null,
      visibleEndDate: null,
      visibleStartIndex: 0,
    });
    const [prevDates, setPrevDates] = useState<{
      prevStartDate: Moment | null;
      prevEndDate: Moment | null;
    }>({
      prevStartDate: null,
      prevEndDate: null,
    });
  
    // Initialize LayoutProvider
    useEffect(() => {
      const { height, width, marginHorizontal = 0 } = renderDayParams;
      const calculatedItemWidth = width + marginHorizontal * 2;
      const calculatedItemHeight = height;
  
      const lp = new LayoutProvider(
        () => 0, // Only 1 view type
        (type, dim) => {
          dim.width = calculatedItemWidth;
          dim.height = calculatedItemHeight;
        }
      );
  
      setLayoutProvider(lp);
      setItemWidth(calculatedItemWidth);
      setItemHeight(calculatedItemHeight);
    }, [renderDayParams]);
  
    // Update DataProvider when calendarData changes
    useEffect(() => {
      setCurrentDataProvider(dataProvider.cloneWithRows(calendarData));
    }, [calendarData, dataProvider]);
  
    // Cleanup on unmount
    useEffect(() => {
      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };
    }, []);
  
    // Expose scrollToDate via ref
    useImperativeHandle(ref, () => ({
      scrollToDate: (date: Date) => {
        let targetDate = moment(date).subtract(
          Math.round(numVisibleItems / 2) - 1,
          "days"
        );
        if (minDate && targetDate.isBefore(minDate, "day")) {
          targetDate = moment(minDate);
        } else if (maxDate && targetDate.isAfter(maxDate, "day")) {
          targetDate = moment(maxDate);
        }
  
        const index = calendarData.findIndex((item) =>
          item.date.isSame(targetDate, "day")
        );
  
        if (index !== -1 && rlvRef.current) {
          rlvRef.current.scrollToIndex(index, true);
        }
      },
    }));
  
    // Shift days forward by one week (append)
    const shiftDaysForward = useCallback(
      (visibleStartDate: Moment | null = visibleDates.visibleStartDate) => {
        if (!visibleStartDate || shiftingRef.current) return;
        shiftingRef.current = true;
        console.log("Shifting Days Forward");
  
        const lastDate = calendarData[calendarData.length - 1].date.clone();
        const newWeekStart = lastDate.clone().add(1, "week").startOf("week");
        const newWeekDates: { date: Moment }[] = [];
  
        for (let i = 0; i < 7; i++) {
          const date = newWeekStart.clone().add(i, "days");
          if (maxDate && date.isAfter(maxDate, "day")) break;
          newWeekDates.push({ date });
        }
  
        if (newWeekDates.length === 0) {
          console.log("No more dates to append.");
          shiftingRef.current = false;
          return;
        }
  
        setCalendarData((prev) => [...prev, ...newWeekDates]);
  
        // Reset shifting flag after delay
        timeoutRef.current = setTimeout(() => {
          shiftingRef.current = false;
          console.log("Finished shifting forward.");
        }, 500);
      },
      [calendarData, maxDate, visibleDates.visibleStartDate]
    );
  
    // Shift days backward by one week (prepend)
    const shiftDaysBackward = useCallback(
      (visibleStartDate: Moment | null = visibleDates.visibleStartDate) => {
        if (!visibleStartDate || shiftingRef.current) return;
        shiftingRef.current = true;
        console.log("Shifting Days Backward");
  
        const firstDate = calendarData[0].date.clone();
        const newWeekStart = firstDate.clone().subtract(1, "week").startOf("week");
        const newWeekDates: { date: Moment }[] = [];
  
        for (let i = 0; i < 7; i++) {
          const date = newWeekStart.clone().add(i, "days");
          if (minDate && date.isBefore(minDate, "day")) break;
          newWeekDates.push({ date });
        }
  
        if (newWeekDates.length === 0) {
          console.log("No more dates to prepend.");
          shiftingRef.current = false;
          return;
        }
  
        setCalendarData((prev) => [...newWeekDates, ...prev]);
  
        // After prepending, adjust scroll position to maintain view
        timeoutRef.current = setTimeout(() => {
          if (rlvRef.current) {
            rlvRef.current.scrollToIndex(
              newWeekDates.length + visibleDates.visibleStartIndex,
              false
            );
          }
          shiftingRef.current = false;
          console.log("Finished shifting backward.");
        }, 100);
      },
      [calendarData, minDate, visibleDates.visibleStartIndex]
    );
  
    // Debounced shifting functions
    const debouncedShiftForward = useCallback(
      debounce((visibleStartDate: Moment | null) => {
        shiftDaysForward(visibleStartDate);
      }, 300),
      [shiftDaysForward]
    );
  
    const debouncedShiftBackward = useCallback(
      debounce((visibleStartDate: Moment | null) => {
        shiftDaysBackward(visibleStartDate);
      }, 300),
      [shiftDaysBackward]
    );
  
    // Handle visible indices change
    const onVisibleIndicesChanged = useCallback(
        (all: number[]) => {
          const visibleStartIndex = all[0];
          const visibleStartDate = calendarData[visibleStartIndex]
            ? calendarData[visibleStartIndex].date.clone()
            : null;
          const visibleEndIndex = Math.min(
            visibleStartIndex + numVisibleItems - 1,
            calendarData.length - 1
          );
          const visibleEndDate = calendarData[visibleEndIndex]
            ? calendarData[visibleEndIndex].date.clone()
            : null;
      
          // Update visible dates state
          setVisibleDates({
            visibleStartDate,
            visibleEndDate,
            visibleStartIndex,
          });
      
          // Check for week or month changes
          if (
            !prevDates.prevStartDate ||
            !prevDates.prevEndDate ||
            !visibleStartDate?.isSame(prevDates.prevStartDate, "week") ||
            !visibleEndDate?.isSame(prevDates.prevEndDate, "week") ||
            !visibleStartDate?.isSame(prevDates.prevStartDate, "month") ||
            !visibleEndDate?.isSame(prevDates.prevEndDate, "month")
          ) {
            if (onWeekChanged) {
              onWeekChanged(
                visibleStartDate ?? undefined,
                visibleEndDate ?? undefined
              );
            }
          }
      
          // Update month/year for WeekSelectors
          if (updateMonthYear && visibleStartDate && visibleEndDate) {
            updateMonthYear(
              visibleStartDate.month(),
              visibleStartDate.year()
            );
          }
      
          // Update previous dates
          setPrevDates({
            prevStartDate: visibleStartDate,
            prevEndDate: visibleEndDate,
          });
      
          // Determine if shifting is needed
          if (
            pagingEnabled
              ? visibleStartIndex % 7 === 0
              : visibleStartIndex + numVisibleItems >= calendarData.length - 7
          ) {
            debouncedShiftForward(visibleStartDate);
          }
      
          if (
            pagingEnabled
              ? visibleStartIndex % 7 === 0
              : visibleStartIndex <= 7
          ) {
            debouncedShiftBackward(visibleStartDate);
          }
        },
        [
          calendarData,
          debouncedShiftBackward,
          debouncedShiftForward,
          numVisibleItems,
          onWeekChanged,
          pagingEnabled,
          updateMonthYear,
          prevDates.prevEndDate,
          prevDates.prevStartDate,
        ]
      );
      
  
    // Handle scroll start (momentum scroll begin)
    const onScrollStartHandler = useCallback(() => {
      if (onWeekScrollStart) {
        onWeekScrollStart();
      }
    }, [onWeekScrollStart]);
  
    // Handle scroll end (momentum scroll end)
    const onScrollEndHandler = useCallback(() => {
      if (onWeekScrollEnd) {
        onWeekScrollEnd();
      }
    }, [onWeekScrollEnd]);
  
    // Handle scroll begin drag
    const onScrollBeginDragHandler = useCallback(() => {
      if (onWeekScrollStart || onWeekScrollEnd) {
        // Additional logic can be added here if needed
      }
    }, [onWeekScrollStart, onWeekScrollEnd]);
  
    // Handle layout changes to calculate number of visible items
    const onLayoutHandler = useCallback(
      (event: LayoutChangeEvent) => {
        const { width } = event.nativeEvent.layout;
        const calculatedNumVisibleItems = Math.round(width / itemWidth);
        setNumVisibleItems(calculatedNumVisibleItems);
      },
      [itemWidth]
    );
  
    // Row renderer
    const rowRenderer = useCallback(
      (type: number, data: { date: Moment }, index: number) => {
        if (renderDay) {
          return renderDay(data);
        }
        return (
          <View style={styles.dayContainer}>
            <Text>{data.date.format("DD")}</Text>
          </View>
        );
      },
      [renderDay]
    );
  
    // Configure paging props
    const pagingProps = pagingEnabled
      ? {
          decelerationRate: "fast", // 'fast' is equivalent to 0
          snapToInterval: itemWidth * numVisibleItems,
          snapToAlignment: "start" as const,
        }
      : {};
  
    return (
      <View
        style={{ height: itemHeight, flex: 1 }}
        onLayout={onLayoutHandler}
      >
        {layoutProvider && (
          <RecyclerListView
            ref={rlvRef}
            layoutProvider={layoutProvider}
            dataProvider={currentDataProvider}
            rowRenderer={rowRenderer}
            extendedState={renderDayParams}
            initialRenderIndex={initialRenderIndex}
            onVisibleIndicesChanged={onVisibleIndicesChanged}
            isHorizontal
            externalScrollView={externalScrollView}
            scrollViewProps={{
              showsHorizontalScrollIndicator: false,
              contentContainerStyle: {},
              onMomentumScrollBegin: onScrollStartHandler,
              onMomentumScrollEnd: onScrollEndHandler,
              onScrollBeginDrag: onScrollBeginDragHandler,
              ...pagingProps,
            }}
          />
        )}
      </View>
    );
  };
  
  // Default styles
  const styles = StyleSheet.create({
    dayContainer: {
      justifyContent: "center",
      alignItems: "center",
      // Additional styling as needed
    },
  });
  
  // Wrap the component with forwardRef
  export default forwardRef(CalendarScroller);
  