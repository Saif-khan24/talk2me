import AsyncStorage
from '@react-native-async-storage/async-storage';

import { User }
from '../../../common/types/User';

import {
 defaultProfile,
}
from '../data/defaultProfile';

const PROFILE_KEY =
'TALK2ME_PROFILE';

class ProfileService {

 async getProfile()
 : Promise<User> {

   try {

     const data =
       await AsyncStorage.getItem(
         PROFILE_KEY,
       );

     if (data) {
       return JSON.parse(
         data,
       );
     }

     await this.saveProfile(
       defaultProfile,
     );

     return defaultProfile;

   } catch {

     return defaultProfile;
   }
 }

 async saveProfile(
   profile: User,
 ) {

   await AsyncStorage.setItem(
     PROFILE_KEY,
     JSON.stringify(profile),
   );
 }

 async updateStatus(
   status:
     | 'AVAILABLE'
     | 'AWAY',
 ) {

   const profile =
     await this.getProfile();

   profile.status =
     status;

   await this.saveProfile(
     profile,
   );

   return profile;
 }

 async updateName(
   name: string,
 ) {

   const profile =
     await this.getProfile();

   if (
     profile.isNameLocked
   ) {
     return profile;
   }

   profile.name = name;

   profile.isNameLocked =
     true;

   await this.saveProfile(
     profile,
   );

   return profile;
 }
}

export default new ProfileService();