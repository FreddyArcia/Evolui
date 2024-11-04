import Svg, { Path, Rect } from 'react-native-svg'
import { IconAtomName } from './type'
import {
  AppleIcon,
  BellNotificationIcon,
  BellNotificationLineIcon,
  CalendarIcon,
  CalendarWeekIcon,
  DashboardIcon,
  DumbbellsIcon,
  FilterIcon,
  HomeIcon,
  LogoutIcon,
  MagnifyingGlassIcon,
  MedalIcon,
  StopwatchIcon,
  InstagramIcon,
} from 'assets/icons/general'
import { LogoEvolui } from 'assets/icons/general/logoEvolui'
import { CheckMarkIcon } from 'assets/icons/general/checkMark'
import { StartIcon } from 'assets/icons/general/start'

export const IconAtom = (props: {
  name: IconAtomName
  size: number
  color: string
}): JSX.Element => {
  switch (props.name) {
    case 'logo-evolui': {
      return <LogoEvolui {...props} />
    }
    case 'bell-notification-evolui': {
      return <BellNotificationIcon {...props} />
    }
    case 'bell-notification-line-evolui': {
      return <BellNotificationLineIcon {...props} />
    }
    case 'medal-evolui': {
      return <MedalIcon {...props} />
    }
    case 'magnifying-glass-evolui': {
      return <MagnifyingGlassIcon {...props} />
    }
    case 'filter-evolui': {
      return <FilterIcon {...props} />
    }
    case 'calendar-evolui': {
      return <CalendarIcon {...props} />
    }
    case 'calendar-week-evolui': {
      return <CalendarWeekIcon {...props} />
    }
    case 'stopwatch-evolui': {
      return <StopwatchIcon {...props} />
    }
    case 'dumbbells-evolui': {
      return <DumbbellsIcon {...props} />
    }
    case 'home-evolui': {
      return <HomeIcon {...props} />
    }
    case 'apple-evolui': {
      return <AppleIcon {...props} />
    }
    case 'dashboard-evolui': {
      return <DashboardIcon {...props} />
    }
    case 'logout-box-line': {
      return <LogoutIcon {...props} />
    }
    case 'instagram': {
      return <InstagramIcon {...props} />
    }
    case 'check-mark': {
      return <CheckMarkIcon {...props} />
    }
    case 'start': {
      return <StartIcon {...props} />
    }
    default: {
      return (
        <Svg width={props.size} height={props.size} viewBox={`0 0 1024 1024`}>
          <Path
            fill="#ff0000"
            d="M512 938.667c-235.648 0-426.667-191.019-426.667-426.667s191.019-426.667 426.667-426.667c235.648 0 426.667 191.019 426.667 426.667s-191.019 426.667-426.667 426.667zM512 853.333c90.526 0 177.348-35.964 241.361-99.972 64.009-64.013 99.972-150.835 99.972-241.361 0-90.527-35.964-177.347-99.972-241.359-64.013-64.013-150.835-99.974-241.361-99.974-90.527 0-177.347 35.962-241.359 99.974s-99.974 150.832-99.974 241.359c0 90.526 35.962 177.348 99.974 241.361 64.012 64.009 150.832 99.972 241.359 99.972zM469.333 640h85.333v85.333h-85.333v-85.333zM554.667 569.813v27.52h-85.333v-64c0-11.315 4.497-22.17 12.497-30.17s18.854-12.497 30.17-12.497c12.122 0 23.991-3.443 34.231-9.929 10.24-6.481 18.432-15.74 23.616-26.697s7.151-23.159 5.67-35.19c-1.481-12.030-6.345-23.392-14.033-32.765-7.684-9.373-17.873-16.37-29.38-20.179s-23.859-4.271-35.618-1.334c-11.759 2.937-22.443 9.153-30.805 17.925-8.367 8.771-14.067 19.738-16.444 31.624l-83.712-16.768c5.19-25.938 17.174-50.032 34.727-69.82s40.046-34.56 65.181-42.806c25.135-8.246 52.006-9.67 77.871-4.126s49.792 17.856 69.338 35.678c19.546 17.823 34.010 40.516 41.911 65.76s8.96 52.132 3.063 77.92c-5.897 25.788-18.534 49.545-36.625 68.847-18.086 19.298-40.977 33.451-66.325 41.007z"
          ></Path>
        </Svg>
      )
    }
  }
}
