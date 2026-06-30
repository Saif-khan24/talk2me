import React from 'react';

import {
 Image,
} from 'react-native';

import styles from './styles';

import {
 ProfileAvatarProps,
}
from './types';

const ProfileAvatar = ({
 image,
}: ProfileAvatarProps) => {
 return (
   <Image
     style={styles.avatar}
     source={
       image
         ? { uri: image }
         : require(
             '../../assets/images/user-placeholder.png'
           )
     }
   />
 );
};

export default ProfileAvatar;