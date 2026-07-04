export interface OrderCardProps {
  title: string,
  status: string,
  healthy: boolean,
  percent?: number,
  avartar: string
}

export interface Notification {
  id: number,
  user: string,
  action: string,
  orderId: string,
  timeAgo: string,
  status: 'on-progress' | 'completed',
  type: 'avatar' | 'alert'
}

export interface DataItem {
  id: number;
  value: number;
  label: string;
}

export interface Series {
  overdueData: DataItem[];
  overdueDataWeek: DataItem[];
  overdueDataDay: DataItem[];
}