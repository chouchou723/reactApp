import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Alert, Image, ImageBackground } from 'react-native';
import { getLoginFetch } from '../../utils'
import AsyncStorage from '@react-native-community/async-storage';
const allInfo = require('../../global');
import people from './p.png'
import { Input, Button, CheckBox, Overlay, Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';

function Login(props) {
  const { navigation } = props
  const [userName, setUserName] = useState('');
  const [password, setPassWord] = useState('');
  const [ipValue, setIpValue] = useState('');
  const [ischecked, setIschecked] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const init = async () => {
      const userNamev = await AsyncStorage.getItem('userName')
      const passwordv = await AsyncStorage.getItem('password')
      const ipValuev = await AsyncStorage.getItem('ipValue')
      const ischeckedv = await AsyncStorage.getItem('ischecked')
      console.log(userNamev, passwordv, ipValuev, ischeckedv)
      console.log('ischeckedv', ischeckedv)
      console.log('ischecked', ischecked)
      setUserName(userNamev)
      setPassWord(passwordv)
      setIpValue(ipValuev)
      setIschecked(!!ischeckedv)
    }

    init()

  }, [])

  const login = async () => {
    console.log('login')
    if (!ipValue) {
      Alert.alert('IP不能为空!')
      return
    }
    const res = await getLoginFetch({ url: 'dcmLogin/login', userName, password, ip: ipValue })
    console.log('res++', res)
    allInfo.userInfo = res
    if (res?.resultCode === 0) {
      console.log('ischecked', !!ischecked)
      if (!!ischecked) {
        AsyncStorage.setItem('userName', userName)
        AsyncStorage.setItem('password', password)
        AsyncStorage.setItem('ischecked', '1')
      } else {
        AsyncStorage.setItem('password', '')
        AsyncStorage.setItem('ischecked', '')
      }

      navigation.navigate('Home')
    } else {
      Alert.alert('用户名或者密码错误!')
    }

  }
  const toggleOverlay = () => {
    setIsVisible(!isVisible);
  };

  return (
    <View style={styles.container}>
      <ImageBackground source={require('./1.png')} style={styles.image}>
        <View style={{
          position: 'absolute',
          right: 20,
          top: 30
        }}>
          <Icon
            name="list"
            size={24}
            color='#696969'
            onPress={() => setIsVisible(true)}
          />
        </View>

        <Text h4 style={{ alignSelf: "center" }}>HALO</Text>
        <Image source={people} style={styles.style_image} />
        <Input
          style={styles.text_input}
          placeholder={'请输入账号'}
          onChangeText={userName => setUserName(userName)}
          value={userName}
          leftIcon={
            <Icon
              name='user'
              size={24}
              color='#696969'
            />
          }
        />
        <Input
          secureTextEntry={true}
          style={styles.text_input}
          placeholder={'请输入密码'}
          onChangeText={password => setPassWord(password)}
          value={password}
          textContentType={'password'}
          leftIcon={
            <Icon
              name='key'
              size={24}
              color='#696969'
            />
          }
        />
        <CheckBox
          title='记住密码'
          checked={ischecked}
          onPress={() => setIschecked(!ischecked)}
          containerStyle={{ backgroundColor: 'transparent', borderColor: 'transparent' }}
        />
        <View>
          <Button
            buttonStyle={{
              backgroundColor: 'rgba(90, 154, 230, 1)',
              borderColor: 'transparent',
              borderWidth: 0,
              borderRadius: 30,
              margin: 10,
            }}
            onPress={login}
            icon={
              <Icon
                name="arrow-right"
                size={15}
                color="white"
              />
            }
            title="登录"
          />

        </View>
        <View>
          <Overlay isVisible={isVisible} onBackdropPress={toggleOverlay}>
            <View>
              <Input
                style={styles.text_input}
                placeholder={'请输入IP和端口'}
                onChangeText={value => setIpValue(value)}
                value={ipValue}
              />

              <Text style={{ alignSelf: 'center' }}>格式为：http(s)://192.168.5.241:8080</Text>
              <View
                style={{
                  width: 300,
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  margin: 10
                }}>
                <Button
                  title="确定"
                  onPress={() => {
                    AsyncStorage.setItem('ipValue', ipValue)
                    setIsVisible(false)
                  }}
                />
                <Button
                  title="取消"
                  type="outline"
                  onPress={() => {
                    setIsVisible(false)
                  }}
                />
              </View>

            </View>
          </Overlay>
        </View>
      </ImageBackground>

    </View >
  );
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    color: 'black',
    // margin: 50
  },
  text_input: {
    width: '80%',
    backgroundColor: ''
  },
  style_image: {
    marginTop: 50,
    marginBottom: 30,
    height: 80,
    width: 80,
    alignSelf: 'center',
    borderRadius: 50,
    backgroundColor: '#F0F8FF'
  },
  style_text_login: {
    width: '80%',
    backgroundColor: '#63B8FF',
    marginTop: 40,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  },
  image: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center"
  },
})