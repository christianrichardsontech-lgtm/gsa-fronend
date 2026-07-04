import { Navigation } from '@/types/layout'

export const ROUTES = {
  MYSUBMISSION: '/',
  CREATESUBMISSION: '/create-submission',
  ORDERMANAGEMENT: '/order-management',
  SCHEDULE: '/schedule',
  CUSTOMERMANAGEMENT: '/customer-management',
  EMPLOYEE: '/employee',
  NOTIFICATION: '/notification',
  GOOGLEDRIVE: '/google-drive',
  PAYPAL: '/paypal',
  SETTINGS: '/settings',
  HELPCENTER: 'help-center',
  REFER: '/refer',

  INBOX: 'inbox',
  REPORT: 'report',
  ADMINISTRATION: 'administration',

  ORDERACTIVITY: '/order-activity',
  ORDERACTIVITYEDIT: '/order-activity/:id/:name',
  ORDERSUBJECT: '/order-subject',
  ORDERSUBJECTEDIT: '/order-subject/:id/:name',

  CUSTOMERMANAGEMENTEDIT: '/customer-management/:id/:name/:type',

  SIGNIN: '/signin',
  SIGNUP: '/signup',
  FORGETPASSWORD: '/forgotPassword',
  CODEVERFICATION: '/code-verification',

  ICONS: '/icons',
  LOADING: '/loading',
  NOT_FOUND: '*'
}

export const navigations: Navigation[] = [
  { title: 'Services & Prices', link: '/services' },
  { title: 'Research', link: '/research' },
  { title: 'Values', link: '/values' },
  { title: 'Set Registry', link: '/set-registry' },
  { title: 'Support', link: '/support' },
  { title: 'More', link: '/more' }
]

export const bottomFooterNav: Navigation[] = [
  { title: 'Terms of Use', link: '/' },
  { title: 'Privacy', link: '/' },
  { title: 'Contact', link: '/' },
  { title: 'Cookie', link: '/' }
]
