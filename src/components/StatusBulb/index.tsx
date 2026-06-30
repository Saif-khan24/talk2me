import React from 'react';
import { View } from 'react-native';

import styles from './styles';

const StatusBulb = ({ status }) => {

  const getColor = () => {
    switch (status) {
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
    <View
      style={[
        styles.bulb,
        {
          backgroundColor: getColor(),
        },
      ]}
    />
  );
};

export default StatusBulb;