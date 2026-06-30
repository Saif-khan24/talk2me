import React from 'react';

import {
 Modal,
 View,
 Text,
 TouchableOpacity,
 Linking,
} from 'react-native';

import styles from './styles';

import {
 Props,
} from './types';

const ContactActionSheet = ({
 visible,
 contact,
 onClose,
}: Props) => {

 if (!contact) {
   return null;
 }

 const phone =
   contact.phoneNumber;

 const callUser = () => {
   Linking.openURL(
     `tel:${phone}`,
   );
 };

 const sendSms = () => {
   Linking.openURL(
     `sms:${phone}`,
   );
 };

 const openWhatsapp =
   () => {
     Linking.openURL(
       `https://wa.me/${phone}`,
     );
   };

 return (
   <Modal
     transparent
     visible={visible}
   >
     <View
       style={
         styles.overlay
       }
     >
       <View
         style={
           styles.container
         }
       >
         <Text
           style={
             styles.title
           }
         >
           {
             contact.displayName
           }
         </Text>

         {contact.status ===
           'AVAILABLE' && (
           <TouchableOpacity
             style={
               styles.button
             }
             onPress={
               callUser
             }
           >
             <Text>
               Call
             </Text>
           </TouchableOpacity>
         )}

         <TouchableOpacity
           style={styles.button}
           onPress={
             openWhatsapp
           }
         >
           <Text>
             WhatsApp
           </Text>
         </TouchableOpacity>

         <TouchableOpacity
           style={styles.button}
           onPress={sendSms}
         >
           <Text>
             SMS
           </Text>
         </TouchableOpacity>

         <TouchableOpacity
           style={styles.button}
           onPress={onClose}
         >
           <Text>
             Close
           </Text>
         </TouchableOpacity>
       </View>
     </View>
   </Modal>
 );
};

export default ContactActionSheet;