// import { useFocusEffect, useNavigation, CommonActions } from '@react-navigation/native';
// import { BackHandler, Alert } from 'react-native';
// import { useCallback } from 'react';

// export const useConfirmBack = (message = 'Are you sure you want to go back?') => {
//   const navigation = useNavigation();

//   useFocusEffect(
//     useCallback(() => {
//       const onBackPress = () => {
//         Alert.alert('Exit App?', message, [
//           { text: 'Cancel', style: 'cancel' },
//           {
//             text: 'Yes',
//             onPress: () => {
//               navigation.dispatch(
//                 CommonActions.reset({
//                   index: 0,
//                   routes: [{ name: 'HomeScreen' }],
//                 })
//               );
//             },
//           },
//         ]);
//         return true;
//       };

//       BackHandler.addEventListener('hardwareBackPress', onBackPress);

//       return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
//     }, [navigation, message])
//   );
// };
