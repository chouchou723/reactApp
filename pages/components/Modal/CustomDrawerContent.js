import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  TouchableHighlight
} from 'react-native'
import { Avatar, Text, Button } from 'react-native-elements';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-community/async-storage';
import { colors } from '@config'
import { getFontDp, getHeightDp, getWidthDp } from '@size'
import {
  DrawerContentScrollView,
  //   DrawerItem,
  useDrawerStatus
} from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import WaterMarkViewCom from '../WaterMarkViewCom'
console.log('WaterMarkViewCom===========================', WaterMarkViewCom)

export default (props) => {
  const navigation = useNavigation();
  const [userInfo, setUserInfo] = useState('')
  const [useColor, setUseColor] = useState('#fff')
  const isDrawerOpen = useDrawerStatus() === 'open';
  const { userName = '', roleName = '' } = userInfo
  useEffect(() => {
    const getUserInfo = async () => {
      const res = await AsyncStorage.getItem('userInfo');
      const jres = JSON.parse(res);
      res && setUserInfo(jres);
      setUseColor(colors[jres.color]);

    }
    if (isDrawerOpen) {
      getUserInfo()
    }
  }, [isDrawerOpen])

  return (
    <WaterMarkViewCom>
      <DrawerContentScrollView {...props}
        style={{ backgroundColor: colors.bg1 }}
        scrollEnabled={false}

      >
        {/* <DrawerItemList {...props} /> */}
        <View style={styles.drawBody}>

          <Avatar
            title={userName.slice(0,1)}
            titleStyle={{ fontSize: getFontDp(100),marginTop:-getHeightDp(20) }}
            size={64}
            containerStyle={
              [styles.itemLeft,
              {
                backgroundColor: useColor,
              }]
            }
            rounded
          />
           
          <Text h4 style={[styles.itemLeft, { marginTop: getHeightDp(25), color: colors.grey1 }]}>{userName}</Text>
          <Text h5 style={[styles.itemLeft, { color: colors.grey3 }]}>{roleName}</Text>
          <Button
            onPress={() => {
              AsyncStorage.removeItem('token', (e) => {
                navigation.navigate('Login')
              })
            }}
            title='退出'
            icon={<Icon
              name="exit-run"
              size={30}
              color={colors.white}
              style={{ marginRight: getWidthDp(20) }}
            />}
            buttonStyle={styles.logoutButton1}
            containerStyle={styles.logoutButton}
            activeOpacity={0.8}
          // titleStyle={styles.loginTextButton}
          />

        </View>

        {/* <TouchableHighlight
          activeOpacity={0.6}
          underlayColor="white"
          onPress={() => {
            AsyncStorage.clear(() => {
              navigation.navigate('Login')
            })
          }}
        >
          <View style={[styles.itemLeft, {
            marginTop: getHeightDp(950),
            marginBottom: 10,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center'
          }]}>
            <Icon
              name="sign-out"
              size={20}
              color={colors.feishu10}
            />
            <Text style={[{ fontSize: 16, color: colors.grey1, marginLeft: getWidthDp(5) }]}>退出</Text>
          </View>
        </TouchableHighlight> */}

      </DrawerContentScrollView>
    </WaterMarkViewCom>
  )
}

const styles = StyleSheet.create({
  itemLeft: {
    marginLeft: getWidthDp(40)
  },
  drawBody: {
    height: getHeightDp(1334),
    paddingTop: getHeightDp(40),
  },
  logoutButton: {
    position: 'absolute',
   bottom:0,
    left: 0,
    width: '100%',
  },
  logoutButton1: {
    backgroundColor: 'red',
    height: getHeightDp(120),
  },
})