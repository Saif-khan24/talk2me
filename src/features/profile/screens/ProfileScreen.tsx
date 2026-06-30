import React,
{
 useState,
} from 'react';

import {
 View,
 Text,
 Switch,
 Alert,
} from 'react-native';
import {
  SafeAreaView,
} from 'react-native-safe-area-context';
import styles
from '../styles/profile.styles';

import useProfile
from '../../profile/hooks/userProfile';

import ProfileAvatar
from '../../../components/ProfileAvatar';

import StatusBulb
from '../../../components/StatusBulb';

import AppInput
from '../../../components/AppInput';

import AppButton
from '../../../components/AppButton';

const ProfileScreen = () => {

 const {
   user,
   updateStatus,
   updateName,
 } =
 useProfile();

 const [
   newName,
   setNewName,
 ]
 =
 useState('');

 if (!user) {
   return null;
 }

 const handleNameChange =
 async () => {

   if (
     !newName.trim()
   ) {
     return;
   }

   await updateName(
     newName,
   );

   Alert.alert(
     'Success',
     'Name updated successfully',
   );
 };

 return (

<SafeAreaView
    style={styles.container}
    edges={['top']}
  >

     <ProfileAvatar
       image={
         user.profileImage
       }
     />

     <Text
       style={
         styles.name
       }
     >
       {user.name}
     </Text>

     <Text
       style={
         styles.mobile
       }
     >
       {user.mobile}
     </Text>

     <View
       style={
         styles.statusRow
       }
     >

       <StatusBulb
         status={
           user.status
         }
       />

       <Text
         style={
           styles.statusText
         }
       >
         {user.status}
       </Text>

     </View>

     <View
       style={
         styles.switchRow
       }
     >

       <Text>
         Available
       </Text>

       <Switch
         value={
           user.status ===
           'AVAILABLE'
         }
         onValueChange={
           updateStatus
         }
       />

     </View>
{/* 
     {!user.isNameLocked && (
       <>
         <View
           style={
             styles.editInput
           }
         >
           <AppInput
             value={
               newName
             }
             placeholder="Change Name"
             onChangeText={
               setNewName
             }
           />
         </View>

         <View
           style={
             styles.button
           }
         >
           <AppButton
             title="Update Name"
             onPress={
               handleNameChange
             }
           />
         </View>

         <Text
           style={
             styles.note
           }
         >
           Name can be changed
           only once
         </Text>
       </>
     )}

     {user.isNameLocked && (
       <Text
         style={
           styles.note
         }
       >
         Name already changed
       </Text>
     )} */}

     <Text
       style={
         styles.version
       }
     >
       Version 1.0.0
     </Text>

   </SafeAreaView>
 );
};

export default ProfileScreen;