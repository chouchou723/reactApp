import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Image, Button } from "react-native";
import AsyncStorage from '@react-native-community/async-storage';
import { Text } from 'react-native-elements';
import { navigate } from '../../../../RootNavigation';
import pimg from './p.png'
import { getHeightDp, getWidthDp } from '../../../../size';

export default () => {

  const [userInfo, setUserInfo] = useState('')

  useEffect(() => {
    const getUserInfo = async () => {
      const res = await AsyncStorage.getItem('userInfo')
      res && setUserInfo(JSON.parse(res))
    }
    getUserInfo()
  }, [])


  const loginOut = () => {
    AsyncStorage.removeItem('token', (error) => {
      if (!error) {
        navigate('Login')
      }
    })
  }

  return (
    <View style={[styles.container, {
      // Try setting `flexDirection` to `"row"`.
      flexDirection: "column",
      color: 'black'
    }]}>
      <View style={{ flex: 2, backgroundColor: "#E0FFFF", justifyContent: 'center', alignItems: 'center' }} >
        <View style={{ backgroundColor: "green", width: getWidthDp(100), height: getWidthDp(100), borderRadius: 50 }} >
          <Image
            style={styles.tinyLogo}
            source={pimg}
          />
        </View>
        <View style={styles.textview}><Text style={styles.textfont}>{userInfo.userName}</Text></View>
      </View>
      <View style={{ flex: 3, backgroundColor: "white" }} >
        <View style={styles.row}>
          <View><Text>角色</Text></View>
          <View><Text>{userInfo.roleName}</Text></View>
        </View>
        <View style={styles.row}>
          <View><Text>手机号</Text></View>
          <View><Text>{userInfo.phone}</Text></View>
        </View>
        <View style={styles.row}>
          <View><Text>电子邮箱</Text></View>
          <View><Text>{userInfo.mail}</Text></View>
        </View>
      </View>
      <View style={{ marginBottom: 0 }}>
        <Button
          color='#DCDCDC'
          onPress={loginOut}
          title="退出1"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: 'space-between',
    margin: getHeightDp(10),
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5'
  },
  container: {
    flex: 1,
  },
  tinyLogo: {
    width: getWidthDp(100),
    height: getWidthDp(100),
  },
  logo: {
    width: getWidthDp(66),
    height: getWidthDp(58),
  },
  textview: {
    marginTop: getHeightDp(10),
    paddingHorizontal: getHeightDp(8),
    paddingVertical: getHeightDp(6),
    borderRadius: 4,
    backgroundColor: "oldlace",
    marginHorizontal: "1%",
    marginBottom: getHeightDp(6),
    textAlign: "center",
  },
  textfont: {
    fontSize: 12,
    fontWeight: "500",
    color: "green",
  }
});
