import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
  },

  statusContainer: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusText: {
    marginLeft: 8,
    fontSize: 15,
    color: '#555',
  },

  listContent: {
    paddingHorizontal: 20,
  },

  emptyText: {
    marginTop: 50,
    textAlign: 'center',
    color: '#777',
  },
});