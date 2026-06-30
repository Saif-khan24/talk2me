import {
 createSlice,
 PayloadAction,
}
from '@reduxjs/toolkit';

const profileSlice =
createSlice({

 name:'profile',

 initialState:{
   user:null,
 },

 reducers:{

  setUser(
   state,
   action:
   PayloadAction<any>
  ){

   state.user =
   action.payload;
  }
 }
});

export const {
 setUser,
}
=
profileSlice.actions;

export default
profileSlice.reducer;