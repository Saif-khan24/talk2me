import { StyleSheet } from 'react-native';

export default StyleSheet.create({

 container:{
   flex:1,

   alignItems:'center',

   backgroundColor:'#FFF',

   paddingTop:40,

   paddingHorizontal:20,
 },

 name:{
   fontSize:24,

   fontWeight:'700',

   marginTop:15,
 },

 mobile:{
   fontSize:15,

   color:'#777',

   marginTop:5,
 },

 statusRow:{
   flexDirection:'row',

   alignItems:'center',

   marginTop:30,
 },

 statusText:{
   marginLeft:10,

   fontSize:18,

   fontWeight:'600',
 },

 switchRow:{
   flexDirection:'row',

   alignItems:'center',

   marginTop:20,
 },

 editInput:{
   width:'100%',

   marginTop:30,
 },

 button:{
   width:'100%',

   marginTop:15,
 },

 note:{
   marginTop:10,

   color:'#777',
 },

 version:{
   position:'absolute',

   bottom:30,

   color:'#AAA',
 },
});