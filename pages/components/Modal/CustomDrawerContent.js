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
  DrawerItem,
  useDrawerStatus
} from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import WaterMarkViewCom from '../WaterMarkViewCom'
import { userInfohooks } from '@usehooks';
import { useDarkMode } from 'react-native-dynamic';


export default (props) => {
  const navigation = useNavigation();
  const [userInfo, setUserInfo] = useState({ userName: 'N/A', roleName: '', color: 'feishu1' })
  const isDrawerOpen = useDrawerStatus()
  const isDarkMode = useDarkMode()

  useEffect(() => {
    const getUserInfo = async () => {
      const res = await AsyncStorage.getItem('userInfo')
      res && setUserInfo(JSON.parse(res))
      console.log(isDrawerOpen)
    }
    !userInfo.roleName && getUserInfo();
  }, [isDrawerOpen])

  //   const { userName = '', roleName = '', color = 'white' } = userInfo


  return (
    <WaterMarkViewCom>
      <DrawerContentScrollView {...props}
        style={styles.drawerContentScrollViewBgColor}
        scrollEnabled={false}

      >
        {/* <DrawerItemList {...props} /> */}
        <View style={styles.drawBody}>

          <Avatar
            title={userInfo.userName.slice(0, 1)}
            titleStyle={{ fontSize: getFontDp(100), marginTop: -getHeightDp(20) }}
            size={64}
            containerStyle={
              [
                {
                  backgroundColor: colors[userInfo.color],
                }]
            }
            rounded
          />

          <Text style={[styles.userNameText, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>{userInfo.userName}</Text>
          <Text h5 style={[styles.roleNameColor]}>{userInfo.roleName}</Text>
          <View style={[styles.settingView, { borderTopColor: isDarkMode ? colors.greyOutline : colors.grey50, }]}>
            <Text style={styles.settingText}>
              系统设置
            </Text>
          </View>
          <DrawerItem
            label="修改密码"
            labelStyle={{ color: isDarkMode ? colors.pwhite : colors.grey500 }}
            icon={() => {
              return (<Icon
                name="comment-edit-outline"
                size={30}
                color={colors.ok}
              />)
            }}
            onPress={() => {
              navigation.navigate('EditPwd')
            }}
          >
          </DrawerItem>
          <DrawerItem
            label="关于程序"
            labelStyle={{ color: isDarkMode ? colors.pwhite : colors.grey500 }}
            icon={() => {
              return (<Icon
                name="cellphone-information"
                size={30}
                color={colors.feishu1}
              />)
            }}
            onPress={() => {
              navigation.navigate('aboutApp')
            }}
          >
          </DrawerItem>
          <DrawerItem
            label="退出账号"
            labelStyle={{ color: isDarkMode ? colors.pwhite : colors.grey500 }}
            icon={() => {
              return (<Icon
                name="exit-run"
                size={30}
                color={colors.critical}
              />)
            }}
            onPress={() => {
              AsyncStorage.removeItem('token', (e) => {
                AsyncStorage.removeItem('userInfo');
                navigation.navigate('Login')
              })
            }}
          >
          </DrawerItem>
          {/* <Button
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
          /> */}

        </View>

      </DrawerContentScrollView>
    </WaterMarkViewCom>
  )
}

const styles = StyleSheet.create({
  itemLeft: {
  },
  drawBody: {
    height: getHeightDp(1334),
    paddingTop: getHeightDp(40),
    paddingLeft: getWidthDp(40)

  },
  logoutButton: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
  },
  logoutButton1: {
    backgroundColor: 'red',
    height: getHeightDp(120),
  },
  drawerContentScrollViewBgColor: {
    backgroundColor: colors.bg1
  },
  userNameText: {
    marginTop: getHeightDp(25),
    fontSize: getFontDp(50),
    marginBottom: getHeightDp(10),
    fontWeight: 'bold'

  },
  roleNameColor: {
    color: colors.grey3
  },
  settingView: {

    borderTopWidth: 1,
    marginTop: getHeightDp(40),
    paddingTop: getHeightDp(40),
  },
  settingText: {
    fontSize: getFontDp(30),
    color: colors.grey100,
    marginBottom: getHeightDp(40)
  }
})