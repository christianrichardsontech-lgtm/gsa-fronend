import { useDeviceType } from '@/hooks/useDeviceType'
import { colors } from '@/theme/themePrimitives'
import { Paper, Stack, Typography } from '@mui/material'
import React from 'react'

export default function SubmissionComponent({
  header,
  description,
  children,
  summary
}: {
  header: string
  description: string | React.ReactNode
  children: React.ReactNode
  summary: React.ReactNode
}) {
  const { isDesktop } = useDeviceType()

  return (
    <Stack direction={isDesktop ? 'row' : 'column'} justifyContent='space-between' gap='30px' width='100%' py={3}>
      <Stack gap={4} width='100%'>
        <Typography variant='h3' color='secondary' sx={{ color: colors.black }}>
          Create Submission
        </Typography>
        <Stack gap={3}>
          <Stack gap={0.5}>
            <Typography variant='h5' textTransform='capitalize' letterSpacing='1px'>
              {header}
            </Typography>
            <Typography variant='subtitle2' color='primary'>
              {description}
            </Typography>
          </Stack>

          {children}
        </Stack>
      </Stack>

      <Paper
        elevation={0}
        sx={{
          padding: 2,
          minWidth: '400px',
          height: 'fit-content',
          backgroundColor: 'transparent',
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)'
        }}
      >
        <Stack gap={2}>
          <Typography variant='h6'>Summary</Typography>
          {summary}
        </Stack>
      </Paper>
    </Stack>
  )
}
