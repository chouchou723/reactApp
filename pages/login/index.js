import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, Alert, Modal, TouchableOpacity } from 'react-native';
import { getLoginFetch } from '../../utils'
import AsyncStorage from '@react-native-community/async-storage';
const allInfo = require('../../global');
import people from './p.png'
import { Input, Button, CheckBox, Overlay } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';


function Login({ navigation }) {
  const [userName, setUserName] = useState('');
  const [password, setPassWord] = useState('');
  const [ipValue, setIpValue] = useState('');
  const [ischecked, setIschecked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  // const [value, onChangeText] = useState('Useless Placeholder');

  useEffect(() => {
    const init = async () => {
      const userName = await AsyncStorage.getItem('userName')
      const password = await AsyncStorage.getItem('password')
      const ipValue = await AsyncStorage.getItem('ipValue')
      const ischecked = await AsyncStorage.getItem('ischecked')
      setUserName(userName)
      setPassWord(password)
      setIpValue(ipValue)
      setIschecked(ischecked)
    }
    init()
  }, [])

  const saveNameAndPasswordAndIP = () => {
    AsyncStorage.setItem('userName', userName)
    AsyncStorage.setItem('password', password)
    AsyncStorage.setItem('ischecked', ischecked)
  }

  const cleanNameAndPasswordAndIP = () => {
    AsyncStorage.setItem('userName', '')
    AsyncStorage.setItem('password', '')
    AsyncStorage.setItem('ipValue', '')
    AsyncStorage.setItem('ischecked', false)
  }

  const login = async () => {
    if (!ipValue) {
      Alert.alert('IP不能为空!')
      return
    }
    const res = await getLoginFetch({ url: 'dcmLogin/login', userName, password, ip: ipValue })
    console.log('res++', res)
    allInfo.userInfo = res
    if (res?.resultCode === 0) {
      console.log('ischecked', ischecked)
      if (ischecked) {
        saveNameAndPasswordAndIP()
      } else {
        cleanNameAndPasswordAndIP()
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
      <View style={{
        alignSelf: "flex-end",
      }}>
        <Icon
          name="list"
          size={24}
          color='#fff'
          onPress={() => setIsVisible(true)}
        />
      </View>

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
            color='black'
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
            color='black'
          />
        }
      />
      <CheckBox
        title='记住密码'
        checked={ischecked}
        onPress={() => setIschecked(!ischecked)}
        containerStyle={{ backgroundColor: 'transparent' }}
      />
      <View>
        <Button
          buttonStyle={{ margin: 10 }}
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
              placeholder={'请输入IP'}
              onChangeText={value => setIpValue(value)}
              value={ipValue}
            />
            <View
              style={{
                width: 200,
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
                  setIpValue('')
                }}
              />
            </View>

          </View>
        </Overlay>
      </View>
    </View >
  );
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    color: 'black'
  },
  text_input: {
    width: '80%',
  },
  style_image: {
    marginTop: 50,
    marginBottom: 30,
    height: 80,
    width: 80,
    alignSelf: 'center',
    borderRadius: 50,
    backgroundColor: '#87CEFA'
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
})