import {
 Contact,
} from '../../../common/types/Contact';

export interface Props {
  visible: boolean;

  contact?: Contact;

  onClose: () => void;
}