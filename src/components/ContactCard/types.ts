import {
 Contact,
} from '../../common/types/Contact';

export interface ContactCardProps {
  contact: Contact;
  onPress: (
    contact: Contact,
  ) => void;
}