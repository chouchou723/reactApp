import React, { useEffect, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import Modal from "react-native-modal";
import { View, StyleSheet, ScrollView, Image, Dimensions, TouchableOpacity } from 'react-native';
import { Text, Badge, Button, ListItem, Avatar } from 'react-native-elements'
import { Link } from '@react-navigation/native';
import Home from '../home/components/home'
import Devices from '../home/components/devices'
import Zichan from '../home/components/zichan'
import Warnnings from '../home/components/warnnings'
import { pTx } from '../../size';
import { getFetch } from '../../utils'
import img1 from '../home/components/home/imgs/1.png'
const Tab = createBottomTabNavigator();

const { width, height } = Dimensions.get("window"); //第一种写法

// const ModalTester = ({ navigation }) => {
//   const [isModalVisible, setModalVisible] = useState(false);

//   const toggleModal = () => {
//     setModalVisible(!isModalVisible);
//   };

//   const onPress = () => {
//     setModalVisible(false);
//     navigation.navigate('ScanQRCode', { fromPath: 'home', fromTo: 'zichan_details' })
//   }

//   return (
//     <View>
//       <View style={{ marginLeft: 10 }}>
//         <Icon
//           name="list-circle-outline"
//           size={30}
//           color='white'
//           onPress={toggleModal}
//         />
//       </View>

//       <Modal
//         style={{ marginLeft: 0 }}
//         isVisible={isModalVisible}
//         animationIn="slideInLeft"
//         animationOut="slideOutLeft"
//         deviceHeight={height}
//         onBackButtonPress={() => setModalVisible(false)}
//         onBackdropPress={() => setModalVisible(false)}
//       >
//         <View style={{ height: height, width: 200, backgroundColor: 'white' }}>
//           <View style={{ margin: 20 }}>

//             <TouchableOpacity
//               onPress={onPress}>
//               <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                 <Icon name="scan-outline" size={15} color={'#888888'} />
//                 <Text style={{ color: '#888888' }}>&nbsp;扫一扫</Text>
//               </View>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// }


function MyTabs({ navigation }) {

  // useEffect(() => {
  //   const getIsLogin = async () => {
  //     const res = await getFetch('/assetManagement/showDeviceStatus', navigation)
  //     console.log('getIsLogin', res)
  //   }
  //   getIsLogin()
  // }, [])

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#f4511e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          // fontWeight: 'bold',
        },
        headerTitleAlign: 'center',
      }}
    >
      <Tab.Screen
        name="home"
        options={{
          tabBarLabel: '首页',
          title: '首页',
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={size} color={color} />
          ),
          headerRight: () => (
            <View style={{ marginRight: 10 }}>
              <Icon
                name="person-outline"
                size={25}
                color='white'
                onPress={() => navigation.navigate('settings')}
              />
            </View>

          ),
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon
                onPress={() => navigation.navigate('ScanQRCode', { fromPath: 'home', fromTo: 'zichan_details' })}
                name="scan-outline"
                size={25}
                color='white'
              />
            </View>
            // <ModalTester navigation={navigation} />
          )
        }}

        component={Home}
      />

      <Tab.Screen
        name="zichan"
        options={{
          tabBarLabel: '资产',
          headerShown: false,
          title: '资产',
          tabBarIcon: ({ color, size }) => (
            <Icon name="layers" size={size} color={color} />
          ),
        }}
        component={Zichan}
      />

      <Tab.Screen
        name="devices"
        options={{
          tabBarLabel: '监测',
          headerShown: true,
          title: '监测',
          tabBarIcon: ({ color, size }) => (
            <Icon name="help-buoy" size={size} color={color} />
          ),
        }}
        component={Devices}
      />

      <Tab.Screen
        name="warnnings"
        options={{
          tabBarLabel: '告警',
          title: '告警',
          headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <Icon name="notifications" size={size} color={color} />
          ),
        }}
        component={Warnnings}
      />
    </Tab.Navigator>
  );
}

export default function App(props) {
  return (
    <MyTabs {...props} />
  );
}
