import { StyleSheet } from 'react-native';
import Colors from '../../common/constants/Colors';

export default StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});