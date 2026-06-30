import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  overlay: {
    flex: 1,

    justifyContent: 'flex-end',

    backgroundColor:
      'rgba(0,0,0,0.3)',
  },

  container: {
    backgroundColor: '#FFF',

    padding: 20,

    borderTopLeftRadius: 20,

    borderTopRightRadius: 20,
  },

  title: {
    fontSize: 18,

    fontWeight: '700',
  },

  button: {
    paddingVertical: 16,
  },
});