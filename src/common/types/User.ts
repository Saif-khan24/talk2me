export type UserStatus =
  | 'AVAILABLE'
  | 'AWAY';

export interface User {
  id: string;

  name: string;

  mobile: string;

  profileImage?: string;

  status: UserStatus;

  isNameLocked: boolean;
}