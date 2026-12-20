export interface Notification {
  id: number;
  recipientId: number;
  title: string;
  message: string;
  type?: string;
  relatedOrderId?: number;
  read: boolean;
  createdAt: Date;
}
