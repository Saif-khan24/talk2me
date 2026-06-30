import {
 useEffect,
 useState,
} from 'react';

import { User }
from '../../../common/types/User';

import ProfileService
from '../services/profileService';

const useProfile = () => {

 const [
   user,
   setUser,
 ]
 =
 useState<User>();

 const loadProfile =
 async () => {

   const profile =
   await ProfileService
     .getProfile();

   setUser(profile);
 };

 useEffect(() => {
   loadProfile();
 }, []);

 const updateStatus =
 async (
   value: boolean,
 ) => {

   const updated =
   await ProfileService
     .updateStatus(
       value
         ? 'AVAILABLE'
         : 'AWAY',
     );

   setUser(updated);
 };

 const updateName =
 async (
   name: string,
 ) => {

   const updated =
   await ProfileService
     .updateName(
       name,
     );

   setUser(updated);
 };

 return {

   user,

   updateStatus,

   updateName,

   reload: loadProfile,
 };
};

export default useProfile;