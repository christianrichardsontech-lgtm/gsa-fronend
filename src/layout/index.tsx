import { Suspense } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { Outlet } from 'react-router-dom'

import { PageLoading } from '@/components/core'

import { Box} from '@mui/material'
import Header from './header'
import BottomFooter from './footer'

const Layout = () => {
  return (
    <Box>
      <Header />
      <ErrorBoundary fallback={<p>Please refresh the page or try again.</p>}>
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </ErrorBoundary>
      <BottomFooter />
    </Box>
  )
}

export default Layout
