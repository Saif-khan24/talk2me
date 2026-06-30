import React from 'react';
import {
  TouchableOpacity,
  Text,
} from 'react-native';

import styles from './styles';
import { AppButtonProps } from './types';

const AppButton = ({
  title,
  onPress,
}: AppButtonProps) => {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default AppButton;