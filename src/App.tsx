import { RouterProvider } from 'react-router-dom'

import AppTheme from '@/theme/AppTheme'
import { LayoutProvider } from './context/layout.context'
import { SubmissionProvider } from './context/submission.context'
import router from './routes'

export default function App() {
  return (
    <AppTheme>
      <LayoutProvider>
        <SubmissionProvider>
          <RouterProvider router={router} />
        </SubmissionProvider>
      </LayoutProvider>
    </AppTheme>
  )
}
