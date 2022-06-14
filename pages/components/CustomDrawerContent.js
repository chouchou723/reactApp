import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  TouchableHighlight
} from 'react-native'
import { Avatar, Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-community/async-storage';
import colors from '../config/colors'
import { getHeightDp, getWidthDp } from '../../size'
import {
  DrawerContentScrollView,
  useDrawerStatus
} from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import WaterMarkView from './WaterMarkView'

export default (props) => {
  const navigation = useNavigation();
  const [userInfo, setUserInfo] = useState('')
  const isDrawerOpen = useDrawerStatus() === 'open';
  const { userName = '', roleName = '' } = userInfo

  useEffect(() => {
    const getUserInfo = async () => {
      const res = await AsyncStorage.getItem('userInfo')
      res && setUserInfo(JSON.parse(res))
    }
    if (isDrawerOpen) {
      getUserInfo()
    }
  }, [isDrawerOpen])

  return (
    <WaterMarkView>
      <DrawerContentScrollView {...props}
        style={{ backgroundColor: colors.bg1 }}
      >
        {/* <DrawerItemList {...props} /> */}

        <Avatar
          rounded
          title={userName}
          titleStyle={{ fontSize: 22 }}
          size="large"
          containerStyle={
            [styles.itemLeft,
            {
              backgroundColor: colors.feishu12,
            }]
          }
        />

        <Text h4 style={[styles.itemLeft, { marginTop: getHeightDp(25), color: colors.grey1 }]}>{userName}</Text>
        <Text h5 style={[styles.itemLeft, { color: colors.grey3 }]}>{roleName}</Text>

        <TouchableHighlight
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
        </TouchableHighlight>

      </DrawerContentScrollView>
    </WaterMarkView>
  )
}

const styles = StyleSheet.create({
  itemLeft: {
    marginLeft: '6%',
  }
})