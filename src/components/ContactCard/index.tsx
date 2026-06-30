import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

import styles from './styles';
import { ContactCardProps } from './types';
import StatusBulb from '../StatusBulb';

const ContactCard = ({
  contact,
  onPress,
}: ContactCardProps) => {

  const getStatusLabel = () => {
  switch (contact.status) {
    case 'AVAILABLE':
      return 'Available';

    case 'AWAY':
      return 'Away';

    case 'NOT_USING_APP':
      return 'Not on Talk2Me';

    default:
      return '';
  }
};

const getStatusColor = () => {
  switch (contact.status) {
    case 'AVAILABLE':
      return '#4CAF50';

    case 'AWAY':
      return '#F44336';

    case 'NOT_USING_APP':
      return '#9E9E9E';

    default:
      return '#9E9E9E';
  }
};

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(contact)}
    >
      {/* Left Section */}
      <View style={styles.leftContainer}>
        <Text style={styles.name}>
          {contact.displayName}
        </Text>

        <Text style={styles.phone}>
          {contact.phoneNumber}
        </Text>
      </View>

      {/* Right Section */}
      <View style={styles.rightContainer}>
        <StatusBulb
          status={contact.status}
        />
        {/* <Text
          style={[
            styles.statusText,
            {
              color: getStatusColor(),
            },
          ]}
        >
          {getStatusLabel()}
        </Text> */}
      </View>
    </TouchableOpacity>
  );
};

export default ContactCard;