import { ROUTES } from '@/constants/navigation'
import Layout from '@/layout'
import { Mysubmission } from '@/pages/Mysubmission'
import NotFound from '@/pages/NotFound'
import { createBrowserRouter } from 'react-router-dom'
import Icons from '@/pages/Icons/index'
import CreateSubmission from '@/pages/CreateSubmission'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: ROUTES.MYSUBMISSION,
        element: <Mysubmission />
      },
      {
        path: ROUTES.CREATESUBMISSION,
        element: <CreateSubmission />
      },
      {
        path: ROUTES.ICONS,
        element: <Icons />
      },
      {
        path: ROUTES.NOT_FOUND,
        element: <NotFound />
      },
    ]
  }
])

export default router
