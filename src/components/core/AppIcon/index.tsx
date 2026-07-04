import { FC } from 'react'

import { colors } from '@/theme/themePrimitives'
import Stack from '@mui/material/Stack'

import ArrowRightIcon from '@/assets/icons/arrow-right.svg'
import BellIcon from '@/assets/icons/bell.svg'
import StateIcon from '@/assets/icons/blueState.svg'
import BriefcaseIcon from '@/assets/icons/briefcase.svg'
import CalendarIcon from '@/assets/icons/calendar.svg'
import ChartPieIcon from '@/assets/icons/chart-pie.svg'
import CheckIcon from '@/assets/icons/check.svg'
import ChevronDownIcon from '@/assets/icons/chevron-down.svg'
import ChevronLeftIcon from '@/assets/icons/chevron-left.svg'
import ChevronRightIcon from '@/assets/icons/chevron-right.svg'
import CloseIcon from '@/assets/icons/close.svg'
import CloseCircleIcon from '@/assets/icons/closeCircle.svg'
import CubeIcon from '@/assets/icons/cube.svg'
import CupIcon from '@/assets/icons/cup.svg'
import DocumentTextIcon from '@/assets/icons/document-text.svg'
import DotIcon from '@/assets/icons/dot.svg'
import DotsVerticalIcon from '@/assets/icons/dots-vertical.svg'
import EyeClosedIcon from '@/assets/icons/eye-closed.svg'
import EyeIcon from '@/assets/icons/eye.svg'
import FilterIcon from '@/assets/icons/filter.svg'
import GiftIcon from '@/assets/icons/gift.svg'
import GlobeIcon from '@/assets/icons/globe.svg'
import InboxIcon from '@/assets/icons/inbox.svg'
import LinkIcon from '@/assets/icons/link.svg'
import LocationMarkerIcon from '@/assets/icons/location-marker.svg'
import LogoIcon from '@/assets/icons/logo.svg'
import MailOpenIcon from '@/assets/icons/mail-open.svg'
import MailIcon from '@/assets/icons/mail.svg'
import MenuIcon from '@/assets/icons/menu.svg'
import MoveIcon from '@/assets/icons/move.svg'
import OfficeBuildingIcon from '@/assets/icons/office-building.svg'
import PhoneIncomingIcon from '@/assets/icons/phone-incoming.svg'
import PhoneIcon from '@/assets/icons/phone.svg'
import PlayIcon from '@/assets/icons/play.svg'
import PlusCircleIcon from '@/assets/icons/plus-circle.svg'
import PlusIcon from '@/assets/icons/plus.svg'
import QuestionMarkCircleIcon from '@/assets/icons/question-mark-circle.svg'
import RefreshIcon from '@/assets/icons/refresh.svg'
import SearchIcon from '@/assets/icons/search.svg'
import SelectDownIcon from '@/assets/icons/selectDown.svg'
import SettingsIcon from '@/assets/icons/settings.svg'
import TagIcon from '@/assets/icons/Tag.svg'
import TerminalIcon from '@/assets/icons/terminal.svg'
import TickCircleIcon from '@/assets/icons/tickCircle.svg'
import UploadIcon from '@/assets/icons/upload.svg'
import UserCircleIcon from '@/assets/icons/user-circle.svg'
import UserGroupIcon from '@/assets/icons/user-group.svg'
import UsersIcon from '@/assets/icons/users.svg'
import ViewBoardsIcon from '@/assets/icons/view-boards.svg'
import ViewListIcon from '@/assets/icons/view-list.svg'
import AvatarIcon from '@/assets/icons/avatar.svg'
import DetailIcon from '@/assets/icons/detail.svg'
import RightIcon from '@/assets/icons/rightIcon.svg'
import AlertIcon from '@/assets/icons/alert.svg'
import menuDetailIcon from '@/assets/icons/menuDetail.svg'
import menuStringIcon from '@/assets/icons/menuString.svg'
import eyeActionIcon from '@/assets/icons/eye2.svg'
import importRecordIcon from '@/assets/icons/importRecord.svg'
import exportRecordIcon from '@/assets/icons/exportRecord.svg'
import spreadSheetIcon from '@/assets/icons/spreadSheet.svg'
import employeeTeamIcon from '@/assets/icons/employeeTeam.svg'
import orderActivityIcon from '@/assets/icons/orderActivity.svg'
import orderSubjectIcon from '@/assets/icons/orderSubject.svg'
import tagsImgIcon from '@/assets/icons/tagsImg.svg'
import actionIcon from '@/assets/icons/action.svg'
import rightArrowIcon from '@/assets/icons/rightArrow.svg'
import seAvatarIcon from '@/assets/icons/seAvatar.svg'
import binIcon from '@/assets/icons/rubbishBin.svg'
import arrowDownIcon from '@/assets/icons/arrowDown.svg'
import cellAvatarIcon from '@/assets/icons/cellAvatar.svg'
import rightSvgIcon from '@/assets/icons/rightSvg.svg'
import leftSvgIcon from '@/assets/icons/leftSvg.svg'
import sideCalendar from '@/assets/icons/sideCalendar.svg'
import markReadIcon from '@/assets/icons/markRead.svg'
import WarningIcon from '@/assets/icons/warningIcon.svg'
import ErrorIcon from '@/assets/icons/errorIcon.svg'
import ActiveUserIcon from '@/assets/icons/activeUser.svg'
import InviteIcon from '@/assets/icons/invite.svg'
import LogoAvatarIcon from '@/assets/icons/logoAvatar.svg'
import DashboardIcon from '@/assets/icons/dashboard.svg'
import OrderManagementIcon from '@/assets/icons/orderManagement.svg'
import ScheduleIcon from '@/assets/icons/schedule.svg'
import CustomerManagementIcon from '@/assets/icons/customerManagement.svg'
import EmployeeIcon from '@/assets/icons/employee.svg'
import NotificationIcon from '@/assets/icons/notification.svg'
import GoogleDriveIcon from '@/assets/icons/g-drive.svg'
import PaypalIcon from '@/assets/icons/paypal.svg'
import HeadPhoneIcon from '@/assets/icons/Headphone.svg'
import MainGiftIcon from '@/assets/icons/maingift.svg'
import Profile from '@/assets/icons/profile.svg'
import BlankCard from '@/assets/icons/blank-card.svg'



export const ICONS_MAP = {
  logo: LogoIcon,
  'eye-closed': EyeClosedIcon,
  'arrow-right': ArrowRightIcon,
  profile: Profile,
  bell: BellIcon,
  briefcase: BriefcaseIcon,
  calendar: CalendarIcon,
  'chart-pie': ChartPieIcon,
  check: CheckIcon,
  'chevron-down': ChevronDownIcon,
  'chevron-left': ChevronLeftIcon,
  'chevron-right': ChevronRightIcon,
  close: CloseIcon,
  cube: CubeIcon,
  'document-text': DocumentTextIcon,
  dot: DotIcon,
  'dots-vertical': DotsVerticalIcon,
  eye: EyeIcon,
  filter: FilterIcon,
  gift: GiftIcon,
  globe: GlobeIcon,
  inbox: InboxIcon,
  link: LinkIcon,
  'location-marker': LocationMarkerIcon,
  locationMarker: LocationMarkerIcon,
  'mail-open': MailOpenIcon,
  mail: MailIcon,
  menu: MenuIcon,
  move: MoveIcon,
  'office-building': OfficeBuildingIcon,
  'phone-incoming': PhoneIncomingIcon,
  phone: PhoneIcon,
  play: PlayIcon,
  'plus-circle': PlusCircleIcon,
  plus: PlusIcon,
  'question-mark-circle': QuestionMarkCircleIcon,
  refresh: RefreshIcon,
  search: SearchIcon,
  settings: SettingsIcon,
  terminal: TerminalIcon,
  upload: UploadIcon,
  'user-circle': UserCircleIcon,
  'user-group': UserGroupIcon,
  users: UsersIcon,
  'view-boards': ViewBoardsIcon,
  'view-list': ViewListIcon,
  state: StateIcon,
  cup: CupIcon,
  tag: TagIcon,
  'tick-circle': TickCircleIcon,
  'close-cilcle': CloseCircleIcon,
  'select-down': SelectDownIcon,
  'avatar': AvatarIcon,
  'detail': DetailIcon,
  'right-icon': RightIcon,
  'alert': AlertIcon,
  'menu-detail': menuDetailIcon,
  'menu-string': menuStringIcon,
  'eye-action': eyeActionIcon,
  'import-record': importRecordIcon,
  'export-record': exportRecordIcon,
  'spredsheet': spreadSheetIcon,
  'employee-team': employeeTeamIcon,
  'order-activity': orderActivityIcon,
  'order-subject': orderSubjectIcon,
  'tags-Img': tagsImgIcon,
  'action': actionIcon,
  'right-arrow': rightArrowIcon,
  'se-avatar': seAvatarIcon, 
  bin: binIcon,
  arrowDown: arrowDownIcon,
  cellAvatar: cellAvatarIcon,
  rightSvg:rightSvgIcon,
  leftSvg:leftSvgIcon,
  'side-calendar':sideCalendar,
  'mark-read':markReadIcon,
  'warningIcon':WarningIcon,
  'errorIcon':ErrorIcon,
  'active-user':ActiveUserIcon,
  'invite':InviteIcon,
  'logoAvatar':LogoAvatarIcon,
  'dashboard':DashboardIcon,
  'order-management':OrderManagementIcon,
  'schedule':ScheduleIcon,
  'customer-management':CustomerManagementIcon,
  'employee':EmployeeIcon,
  'notification':NotificationIcon,
  'google-drive':GoogleDriveIcon,
  'paypal':PaypalIcon,
  'head-phone':HeadPhoneIcon,
  'main-gift':MainGiftIcon,
  'blank-card': BlankCard,
}

export type IconName = keyof typeof ICONS_MAP

interface AppIconProps {
  name: IconName
  colors?: string
  width?: number
  height?: number
  size?: number
  borderRadius?:string
}

export const AppIcon: FC<AppIconProps> = ({ name, colors, size = 20, height, width, borderRadius, ...props }) => {
  const IconComponent = ICONS_MAP[name]

  if (!IconComponent) {
    console.error(`Icon "${name}" not found.`)

    return null
  }

  return (
    <Stack
      className='app-icon'
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        color: colors,
        '& svg': { width: width || size, height: height || size, borderRadius:borderRadius }
      }}
      {...props}
    >
      <IconComponent />
    </Stack>
  )
}
