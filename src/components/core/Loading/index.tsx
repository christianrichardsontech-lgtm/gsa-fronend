import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import LinearProgress from '@mui/material/LinearProgress'
import { FC } from 'react'

interface PageLoadingProps {
  type?: 'circular' | 'linear'
  size?: number
  thickness?: number
  color?: 'primary' | 'secondary' | 'inherit'
  fullScreen?: boolean
}

export const PageLoading: FC<PageLoadingProps> = ({
  type = 'circular',
  size = 40,
  thickness = 3.6,
  color = 'primary',
  fullScreen = true
}) => {
  const LoadingComponent = () => {
    if (type === 'linear') {
      return <LinearProgress color={color} />
    }

    return <CircularProgress size={size} thickness={thickness} color={color} />
  }

  if (fullScreen) {
    return (
      <Box display='flex' justifyContent='center' alignItems='center' minHeight='100vh'>
        <LoadingComponent />
      </Box>
    )
  }

  return (
    <Box display='flex' justifyContent='center' alignItems='center' p={4}>
      <LoadingComponent />
    </Box>
  )
}
