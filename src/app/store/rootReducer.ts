import {
 combineReducers,
}
from '@reduxjs/toolkit';

import authReducer
from '../../redux/auth/authSlice';

import contactsReducer
from '../../redux/contacts/contactsSlice';

import profileReducer
from '../../redux/profile/profileSlice';

export default combineReducers({

 auth:
 authReducer,

 contacts:
 contactsReducer,

 profile:
 profileReducer,
});