import Contacts from 'react-native-contacts';

import {
  PermissionsAndroid,
  Platform,
} from 'react-native';

class ContactService {

  async requestPermission() {

    if (
      Platform.OS === 'android'
    ) {

      const granted =
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS
            .READ_CONTACTS,
        );

      return (
        granted ===
        PermissionsAndroid.RESULTS
          .GRANTED
      );
    }

    const result =
      await Contacts.requestPermission();

    return (
      result === 'authorized'
    );
  }

  async getContacts() {

    const allowed =
      await this.requestPermission();

    if (!allowed) {
      return [];
    }

    const contacts =
      await Contacts.getAll();

    return contacts
      .filter(
        contact =>
          contact.phoneNumbers
            ?.length > 0,
      )
      .map(contact => ({
        recordID:
          contact.recordID,

        displayName:
          contact.displayName,

        phoneNumber:
          contact.phoneNumbers[0]
            ?.number || '',

        status:
          Math.random() > 0.5
            ? 'AVAILABLE'
            : 'AWAY',
      }));
  }
}

export default new ContactService();