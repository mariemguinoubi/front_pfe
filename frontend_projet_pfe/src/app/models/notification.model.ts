export interface Notification {
  _id: string;        // 👈 Obligatoire pour accéder à l’ID MongoDB
  type: string;
  message: string;
  date: string;
  read: boolean;
}
