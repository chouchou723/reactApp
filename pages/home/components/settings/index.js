import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Image, Button } from "react-native";
import AsyncStorage from '@react-native-community/async-storage';
import { Text } from 'react-native-elements';
import { navigate } from '../../../../RootNavigation';
import pimg from './p.png'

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
    AsyncStorage.setItem('token', '')
    navigate('Login')
  }



  return (
    <View style={[styles.container, {
      // Try setting `flexDirection` to `"row"`.
      flexDirection: "column",
      color: 'black'
    }]}>
      <View style={{ flex: 2, backgroundColor: "#E0FFFF", justifyContent: 'center', alignItems: 'center' }} >
        <View style={{ backgroundColor: "green", width: 100, height: 100, borderRadius: 50 }} >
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
          title="退出"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: 'space-between',
    margin: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5'
  },
  container: {
    flex: 1,
  },
  tinyLogo: {
    width: 100,
    height: 100,
  },
  logo: {
    width: 66,
    height: 58,
  },
  textview: {
    marginTop: 10,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: "oldlace",
    marginHorizontal: "1%",
    marginBottom: 6,
    textAlign: "center",
  },
  textfont: {
    fontSize: 12,
    fontWeight: "500",
    color: "green",
  }
});
