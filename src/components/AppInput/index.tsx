import React from 'react';

import {
 TextInput,
} from 'react-native';

import styles from './styles';

import {
 AppInputProps,
}
from './types';

const AppInput = ({
 value,
 placeholder,
 keyboardType,
 onChangeText,
}: AppInputProps) => {
 return (
   <TextInput
     value={value}
     placeholder={placeholder}
     keyboardType={keyboardType}
     onChangeText={onChangeText}
     style={styles.input}
   />
 );
};

export default AppInput;