import {
  useEffect,
  useState,
} from 'react';

import ContactService
from '../services/contactService';

import { Contact }
from '../../../common/types/Contact';

import {
  dummyContacts,
}
from '../data/dummyContacts';

const useContacts = () => {

  const [
    contacts,
    setContacts,
  ] = useState<Contact[]>([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const loadContacts =
    async () => {

      try {

        const result =
          await ContactService.getContacts();

        if (
          result.length > 0
        ) {
          setContacts(
            result,
          );
        } else {
          setContacts(
            dummyContacts,
          );
        }

      } catch {

        setContacts(
          dummyContacts,
        );

      } finally {

        setLoading(
          false,
        );
      }
    };

  useEffect(() => {
    loadContacts();
  }, []);

  return {
    contacts,
    loading,
    refresh: loadContacts,
  };
};

export default useContacts;