export interface Submission {
  items: number
  createAt: string
  serviceLevel: string
  completed: boolean
}

export type GradingItemType = 'standard card grading' | 'topps chrome special' | 'TCG Grading' | 'comic book & manazine'

export type ServerLevelType = 'economy' | 'standard' | 'express'
 
export interface GradingDetailsType {
  itemType: GradingItemType
  cardAmount: number
  declValue: number
  serviceLevel: ServerLevelType
}


