import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet, Alert, Image, ToastAndroid } from 'react-native';
import { Input, Button, CheckBox, Overlay, Text } from 'react-native-elements';
import Modal from "react-native-modal";
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-community/async-storage';
const allInfo = require('../../../global');
import { getLoginFetch } from '../../../utils'
import colors from '../../config/colors'

const Toast = (info = '') => {
  ToastAndroid.showWithGravityAndOffset(
    info,
    ToastAndroid.SHORT,
    ToastAndroid.CENTER,
    25,
    50
  );
}

function Login(props) {
  const { navigation } = props
  const [isLoading, setLoading] = useState(false);
  const [userName, setUserName] = useState('');
  const [password, setPassWord] = useState('');
  const [ipValue, setIpValue] = useState('');
  const [portValue, setPortValue] = useState('');
  const [ischecked, setIschecked] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [isUserNameValid, setIsUserNameValid] = useState(true);
  const [isPassWordValid, setIsPassWordValid] = useState(true);
  const [isUserNameValidMsg, setIsUserNameValidMsg] = useState('');
  const [isPassWordValidMsg, setIsPassWordValidMsg] = useState('');
  const userNameInput = useRef(null);
  const passwordInput = useRef(null);
  const [selectedHttp, setSelectedHttp] = useState('http');

  useEffect(() => {
    const init = async () => {
      const userNamev = await AsyncStorage.getItem('userName')
      const passwordv = await AsyncStorage.getItem('password')
      const ipValuev = await AsyncStorage.getItem('ipValue')
      const portValuev = await AsyncStorage.getItem('portValue')
      const ischeckedv = await AsyncStorage.getItem('ischecked')
      const selectedHttpv = await AsyncStorage.getItem('selectedHttp')
      setUserName(userNamev)
      setPassWord(passwordv)
      setIpValue(ipValuev)
      setPortValue(portValuev)
      setSelectedHttp(selectedHttpv)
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


    if (!isUseNameValidFlag || !isPasswordValidFlag) {
      return
    }

    if (!ipValue) {
      Toast("IP不能为空")
      return
    }
    if (!portValue) {
      Toast("端口不能为空")
      return
    }

    setLoading(true)
    const res = await getLoginFetch({
      url: 'dcmLogin/appLogin',
      userName,
      password,
      // http://172.16.5.27:5001
      ip: selectedHttp + '://' + ipValue + ':' + portValue
    })
    console.log('res+++', res)

    if (res?.resultCode === -2) {
      setIsUserNameValidMsg(res?.resultDesc)
      setIsUserNameValid(false)
    }
    if (res?.resultCode === -1) {
      setIsPassWordValidMsg(res?.resultDesc)
      setIsPassWordValid(false)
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
      <Modal
        testID={'modal'}
        isVisible={isVisible}
        backdropOpacity={0.8}
        animationIn="zoomInDown"
        animationOut="zoomOutUp"
        animationInTiming={1000}
        animationOutTiming={1000}
        backdropTransitionInTiming={1000}
        backdropTransitionOutTiming={1000}
      >
        <View style={styles.modalSty}>
          <View
            style={[styles.box, { margin: 10 }]}
          >
            <Text>代理服务器</Text>
          </View>
          <View
            style={[styles.box, {}]}
          >

            <View style={{
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'space-around',
            }}>
              <View style={{ width: '35%' }}>
                <Picker
                  selectedValue={selectedHttp}
                  onValueChange={(itemValue, itemIndex) =>
                    setSelectedHttp(itemValue)
                  }>
                  <Picker.Item label="http" value="http" />
                  <Picker.Item label="https" value="https" />
                </Picker>
              </View>
              <View style={{ width: '40%' }}>
                <Input
                  style={{
                    width: '100%',

                  }}
                  // style={styles.text_input}  http://172.16.5.27:5001
                  placeholder={'IP'}
                  onChangeText={value => setIpValue(value)}
                  value={ipValue}
                />
              </View>
              <View style={{ width: '20%' }}>
                <Input
                  style={{ width: '100%' }}
                  // style={styles.text_input}  http://172.16.5.27:5001
                  placeholder={'端口'}
                  onChangeText={value => setPortValue(value)}
                  value={portValue}
                />
              </View>
            </View>
            {/* <Text>格式为：http(s)://192.168.5.241:8080</Text> */}
          </View>
          <View
            style={[styles.box]}
          >
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                justifyContent: 'space-around',
                backgroundColor: colors.grey4
              }}>

              <Button
                title="取消"
                type="clear"
                onPress={() => {
                  setIsVisible(false)
                }}
              />
              <Button
                type="clear"
                title="确定"
                onPress={() => {
                  AsyncStorage.setItem('ipValue', ipValue)
                  AsyncStorage.setItem('portValue', portValue)
                  AsyncStorage.setItem('selectedHttp', selectedHttp)
                  setIsVisible(false)
                }}
              />
            </View>
          </View>


        </View>
      </Modal >

      <View style={{ flex: 1 }} />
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
  modalSty: {
    backgroundColor: 'white',
    justifyContent: 'center',
    alignContent: 'center'
  },
  box: {
    // width: '100%',
    // height: 100,
    justifyContent: 'center',
    alignItems: 'center'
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