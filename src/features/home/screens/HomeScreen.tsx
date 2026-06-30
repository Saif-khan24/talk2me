import React,
{
 useState,
} from 'react';

import {
 View,
 Text,
 FlatList,
} from 'react-native';
import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import styles
from '../styles/home.styles';

import useContacts
from '../hooks/useContacts';

import ContactCard
from '../../../components/ContactCard';

import ContactActionSheet
from '../../../common/components/ContactActionSheet';

import StatusBulb
from '../../../components/StatusBulb';

import {
 Contact,
}
from '../../../common/types/Contact';

const HomeScreen = () => {

 const {
   contacts,
 } =
 useContacts();

 const [
   selectedContact,
   setSelectedContact,
 ]
 =
 useState<
 Contact | undefined
 >();

 const [
   visible,
   setVisible,
 ]
 =
 useState(false);

 const openContact =
 (
   contact: Contact,
 ) => {

   setSelectedContact(
     contact,
   );

   setVisible(true);
 };

 return (
<SafeAreaView
    style={styles.container}
    edges={['top']}
  >

     <View
       style={
         styles.header
       }
     >
       <Text
         style={
           styles.title
         }
       >
         talk2me
       </Text>

       <View
         style={
           styles.statusContainer
         }
       >
         <StatusBulb
           status="AVAILABLE"
         />

         <Text
           style={
             styles.statusText
           }
         >
           My Status:
           Available
         </Text>

       </View>

     </View>

     <FlatList
       data={contacts}
       keyExtractor={
         item =>
           item.recordID
       }
       renderItem={({
         item,
       }) => (
         <ContactCard
           contact={item}
           onPress={
             openContact
           }
         />
       )}
       contentContainerStyle={
         styles.listContent
       }
     />

     <ContactActionSheet
       visible={visible}
       contact={
         selectedContact
       }
       onClose={() =>
         setVisible(false)
       }
     />

   </SafeAreaView>
 );
};

export default HomeScreen;