import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet, Alert, Image, ImageBackground } from 'react-native';
import { Input, Button, CheckBox, Overlay, Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-community/async-storage';
const allInfo = require('../../../global');
import { getLoginFetch } from '../../../utils'
import colors from '../../config/colors'

function Login(props) {
  const { navigation } = props
  const [isLoading, setLoading] = useState(false);
  const [userName, setUserName] = useState('');
  const [password, setPassWord] = useState('');
  const [ipValue, setIpValue] = useState('');
  const [ischecked, setIschecked] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [isUserNameValid, setIsUserNameValid] = useState(true);
  const [isPassWordValid, setIsPassWordValid] = useState(true);
  const [isUserNameValidMsg, setIsUserNameValidMsg] = useState('');
  const [isPassWordValidMsg, setIsPassWordValidMsg] = useState('');
  const userNameInput = useRef(null);
  const passwordInput = useRef(null);

  useEffect(() => {
    const init = async () => {
      const userNamev = await AsyncStorage.getItem('userName')
      const passwordv = await AsyncStorage.getItem('password')
      const ipValuev = await AsyncStorage.getItem('ipValue')
      const ischeckedv = await AsyncStorage.getItem('ischecked')

      setUserName(userNamev)
      setPassWord(passwordv)
      setIpValue(ipValuev)
      setIschecked(!!ischeckedv)

      if (passwordv) {
        setIsPassWordValid(true)
      }
      if (userNamev) {
        setIsUserNameValid(true)
      }

    }

    init()

  }, [])

  const login = async () => {
    setIsUserNameValidMsg(userName ? '' : '用户名不能为空')
    setIsPassWordValidMsg(password ? '' : '密码不能为空')
    const isUseNameValidFlag =
      userName || userNameInput.current.shake();
    const isPasswordValidFlag =
      password?.length || passwordInput.current.shake();

    setIsUserNameValid(isUseNameValidFlag)
    setIsPassWordValid(isPasswordValidFlag)

    if (!isUserNameValid || !isPassWordValid) {
      return
    }

    if (!ipValue) {
      Alert.alert('IP不能为空!')
      return
    }
    setLoading(true)
    const res = await getLoginFetch({ url: 'dcmLogin/appLogin', userName, password, ip: ipValue })
    console.log('res+++', res)

    if (res?.resultCode === -2) {
      setIsUserNameValidMsg(res?.resultDesc)
      setIsUserNameValid(false)
    }
    if (res?.resultCode === -1) {
      setIsPassWordValidMsg(res?.resultDesc)
      setIsPassWordValid(false)
    }

    if (!isUserNameValid || !isPassWordValid) {
      return
    }

    if (res?.resultCode === 0) {
      allInfo.userInfo = res
      if (!!ischecked) {
        AsyncStorage.setItem('userName', userName)
        AsyncStorage.setItem('password', password)
        AsyncStorage.setItem('ischecked', '1')
      } else {
        AsyncStorage.setItem('password', '')
        AsyncStorage.setItem('ischecked', '')
      }
      navigation.navigate('Home')
    }
    setLoading(false)
  }

  const toggleOverlay = () => {
    setIsVisible(!isVisible);
  };

  return (
    <View style={styles.container}>

      <View style={{ flex: 1 }} />
      <View style={styles.containerBody}>
        <Text style={styles.title}>HALO</Text>
        <Image source={require('./images/bg.png')} style={styles.style_image} />
        <View style={{ flex: 2, borderRadius: 10, backgroundColor: "white" }} >
          <View style={styles.containerMain}>
            <Input
              ref={userNameInput}
              style={styles.text_input}
              placeholder={'请输入账号'}
              onChangeText={userName => setUserName(userName)}
              value={userName}
              errorMessage={isUserNameValid ? '' : isUserNameValidMsg}
            />
            <Input
              ref={passwordInput}
              secureTextEntry={true}
              style={styles.text_input}
              placeholder={'请输入密码'}
              onChangeText={password => setPassWord(password)}
              value={password}
              textContentType={'password'}
              errorMessage={isPassWordValid ? '' : isPassWordValidMsg}
            />
            <CheckBox
              title='记住密码'
              checked={ischecked}
              onPress={() => setIschecked(!ischecked)}
              containerStyle={{
                backgroundColor: 'transparent',
                borderColor: 'transparent',
                marginLeft: 0,
              }}
            />

          </View>
          <Button
            onPress={login}
            title='登录'
            buttonStyle={styles.loginButton}
            containerStyle={{ marginTop: 32, flex: 0 }}
            activeOpacity={0.8}
            titleStyle={styles.loginTextButton}
            loading={isLoading}
            disabled={isLoading}
          />
          <Icon
            style={{
              position: 'absolute',
              bottom: 5,
              right: 5
            }}
            name="gear"
            size={24}
            color='#696969'
            onPress={() => setIsVisible(true)}
          />
        </View>
      </View>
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

      <View style={{ flex: 1 }} />

      {/* <ImageBackground source={require('./1.png')} style={styles.image}> */}
      {/* <View style={{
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
      </View> */}


    </View >
  );
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.feishu3
  },
  containerBody: {
    flex: 10,
    margin: 25,
    borderRadius: 10,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignContent: 'center',
  },
  containerMain: {
    width: 330,
    height: 200,
    position: 'absolute',
    top: '-10%',
    left: '50%',
    marginTop: -100,
    marginLeft: -165,
    borderRadius: 10,
    backgroundColor: 'white',
    elevation: 1.5,
    padding: 20,
    justifyContent: 'space-around',
  },

  loginButton: {
    backgroundColor: colors.feishu11,
    borderColor: 'transparent',
    borderWidth: 0,
    borderRadius: 10,
    margin: 10,
    marginTop: 100
  },
  loginTextButton: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
  style_image: {
    flex: 2,
    borderRadius: 10,
    height: '100%',
    width: '100%',
  },
  title: {
    zIndex: 99,
    position: 'absolute',
    top: 100,
    right: 60,
    color: 'white',
    fontSize: 40
  },
  text_input: {
    width: '80%',
    height: 40,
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