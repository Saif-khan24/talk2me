// import { UserStatus } from './User';

// export interface Contact {
//   recordID: string;

//   displayName: string;

//   phoneNumber: string;

//   status: UserStatus;
// }

export type ContactStatus =
  | 'AVAILABLE'
  | 'AWAY'
  | 'NOT_USING_APP';

export interface Contact {
  recordID: string;
  displayName: string;
  phoneNumber: string;
  status: ContactStatus;
}