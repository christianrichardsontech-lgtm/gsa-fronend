import { Stack, Typography } from '@mui/material'
import { SubmissionPaper } from './SubmissionPaper'
import { IconName } from '@/components/core/AppIcon'

interface Submission {
  items: number
  createAt: string
  serviceLevel: string
  completed: boolean
}

interface SubmissionSection {
  header: string
  description: string
  blankIcon: IconName
  blankTitle: string
  result: Submission[]
}

const FinalData: Submission[] = [
  {
    items: 10,
    createAt: '9/25/2024',
    serviceLevel: 'Standard Card Grading',
    completed: true
  },
  {
    items: 5,
    createAt: '9/25/2024',
    serviceLevel: 'Standard Card Grading',
    completed: true
  },
  {
    items: 2,
    createAt: '9/25/2024',
    serviceLevel: 'Standard Card Grading',
    completed: false
  },
]

const submissionData: SubmissionSection[] = [
  {
    header: 'Recent',
    description: 'Submissions that you recently completed',
    blankIcon: 'blank-card',
    blankTitle: 'You have no recent submissions',
    result: FinalData.filter(item => item.completed === true)
    
  },
  {
    header: 'In Progress',
    description: 'Submissions that are incomplete',
    blankTitle: 'You have no in-progress submissions',
    blankIcon: 'blank-card',
    result: FinalData.filter(item => item.completed === false)
  }
]

export const SubmissionContent = () => {
  return (
    <Stack direction={{ sm: 'column', lg: 'row' }} gap={4}>
      {submissionData.map((data, index) => (
        <Stack key={index} flex={1} gap={3}>
          <Stack gap={0.5} mb={1}>
            <Typography variant='h5'>{data.header}</Typography>
            <Typography variant='subtitle2' color='primary'>
              {data.description}
            </Typography>
          </Stack>

          <SubmissionPaper 
            blankTitle={data.blankTitle} 
            blankIcon={data.blankIcon} 
            result={data.result} 
          />
        </Stack>
      ))}
    </Stack>
  )
}