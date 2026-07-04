import { useMemo } from 'react'
import { useSubmission } from '@/context/submission.context'

import { Button, Stack } from '@mui/material'
import { gradingTypes } from '@/constants/submission'
import SelectPanel from '@/components/SelectPanel'
import SubmissionComponent from '../SubmissionComponent.tsx'
import { GradingItemType } from '@/types/submission'
import SummaryTip from '../summary'

export default function Grading() {
  const { gradingDetails, setGradingDetails, handleNextStep } = useSubmission()

  const renderContent = useMemo(
    () => (
      <Stack gap={1}>
        {gradingTypes.map((item, index) => (
          <SelectPanel
            detail={item.detail}
            header={item.title}
            icon={item.icon}
            key={`index-${index}`}
            selected={item.title === gradingDetails.itemType}
            onSelect={() => {
              console.log(123)
              setGradingDetails({ ...gradingDetails, itemType: item.title as GradingItemType })
            }}
          />
        ))}
      </Stack>
    ),
    [gradingDetails.itemType]
  )

  const renderSummary = useMemo(
    () => <SummaryTip title='item type' value={gradingDetails.itemType} />,
    [gradingDetails.itemType]
  )

  return (
    <SubmissionComponent
      header='select item type'
      description='Select the item type that you are submitting to order'
      summary={renderSummary}
    >
      {renderContent}
      <Stack alignItems='flex-end'>
        <Button color='primary' variant='contained' size='medium' onClick={handleNextStep}>
          Continue
        </Button>
      </Stack>
    </SubmissionComponent>
  )
}
