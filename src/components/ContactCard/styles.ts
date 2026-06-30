import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    paddingVertical: 16,

    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  leftContainer: {
    flex: 1,
  },

  rightContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 90,
  },

  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },

  phone: {
    marginTop: 4,
    fontSize: 13,
    color: '#777',
  },

  statusText: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '600',
  },
});