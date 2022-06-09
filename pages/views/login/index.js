import React, { useEffect, useState, useRef, useContext } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Image,
  ToastAndroid,
  BackHandler,
  TouchableHighlight,
  Dimensions
} from 'react-native';
import {
  Input,
  Button,
  CheckBox,
  Overlay,
  Text
} from 'react-native-elements';
import Modal from "react-native-modal";
import { SelectCountry } from 'react-native-element-dropdown';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-community/async-storage';
const allInfo = require('../../../global');
import { getLoginFetch } from '../../../utils'
import colors from '../../config/colors'
import { GlobalContext } from '../../../globalContext'
import { wdp } from '../../../size';

const Toast = (info = '') => {
  ToastAndroid.showWithGravityAndOffset(
    info,
    ToastAndroid.SHORT,
    ToastAndroid.CENTER,
    25,
    50
  );
}
const validateIP = ip => {
  const regexIP = /^((25[0-5]|2[0-4]\d|((1\d{2})|([1-9]?\d)))\.){3}(25[0-5]|2[0-4]\d|((1\d{2})|([1-9]?\d)))$/g;
  if (regexIP.test(ip)) {
    return true;
  }
  return false
}

const validatePort = port => {
  const regexPort = /^([0-9]|[1-9]\d{1,3}|[1-5]\d{4}|6[0-5]{2}[0-3][0-5])$/;
  if (regexPort.test(port)) {
    return true;
  }
  return false
}
const local_data = [
  {
    value: 'http',
    lable: 'http',

  },
  {
    value: 'https',
    lable: 'https',

  },
];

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
  const [isIpValid, setIsIpValid] = useState(true);
  const [isPortValid, setIsPortValid] = useState(true);
  const userNameInput = useRef(null);
  const passwordInput = useRef(null);
  const ipInput = useRef(null);
  const portInput = useRef(null);
  const [selectedHttp, setSelectedHttp] = useState('http');
  const [isinit, setIsInit] = useState(false)
  const [globalInfo, setGlobalInfo] = useContext(GlobalContext);


  useEffect(() => {
    const getTokenFun = async () => {
      try {
        const token = await AsyncStorage.getItem('token')
        if (token) {
          navigation.navigate('Home')
        }
      } finally {
        setTimeout(() => {
          setIsInit(true)
        }, 100)
      }
    }
    getTokenFun()
  }, [])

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
      setSelectedHttp(selectedHttpv || 'http')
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
    const ip = selectedHttp + '://' + ipValue + ':' + portValue
    const res = await getLoginFetch({
      url: 'dcmLogin/appLogin',
      userName,
      password,
      // http://172.16.5.27:5001
      ip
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

      AsyncStorage.setItem('userInfo', JSON.stringify(
        {
          userName: res?.data?.user?.userName,
          roleName: res?.data?.user?.roleName,
          phone: res?.data?.user?.phone,
          mail: res?.data?.user?.mail,
        }
      ))

      AsyncStorage.setItem('token', res?.data['X-Auth-Token'])
      AsyncStorage.setItem('ip', ip)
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

  if (!isinit) {
    return null
  }
  return (
    <View style={styles.container}>

      <View style={{ flex: 2 }} />
      <View style={styles.containerBody}>
        <Text style={styles.title}>HALO</Text>
        <Image source={require('./images/bg.png')} style={styles.style_image} />
        <View style={{ flex: 2, borderRadius: 10, backgroundColor: "white" }} >
          <View style={styles.containerMain}>
            <Input
              // inputContainerStyle={{ borderBottomColor: colors.grey4 }}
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
              bottom: 10,
              right: 10
            }}
            name="gear"
            size={28}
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
            style={[styles.box, { marginTop: 10 }]}
          >
            <Text>代理服务器</Text>
          </View>
          <View
            style={[styles.box, { marginTop: 30 }]}
          >

            <View style={{
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'space-around'
              //  alignItems: 'center',

            }}>
              <View style={{ height: 40, padding: 3 }}>
                <Text style={{ color: colors.grey2 }}>代理地址</Text>
              </View>

              <SelectCountry
                placeholder='http'
                placeholderStyle={{
                  fontSize: 15,
                  color: colors.grey2
                }}
                selectedTextStyle={{
                  fontSize: 15,
                  color: colors.grey2
                }}
                inputSearchStyle={{
                  fontSize: 15,
                  color: colors.grey2
                }}
                style={styles.dropdown}
                imageStyle={styles.imageStyle}
                maxHeight={68}
                value={selectedHttp}
                data={local_data}
                valueField="value"
                labelField="lable"
                imageField="image"
                onChange={e => {
                  setSelectedHttp(e.value);
                }}
              />


              <View style={{ width: '32%' }}>
                <Input
                  containerStyle={{
                    borderBottomWidth: 0
                  }}
                  inputContainerStyle={{
                    height: 30,
                    marginLeft: -wdp(8),
                    marginRight: -wdp(8),
                    borderBottomWidth: 0
                  }}
                  inputStyle={{
                    fontSize: 15,
                    color: colors.grey2,
                    border: 'none'
                  }}
                  // style={styles.text_input}  http://172.16.5.27:5001
                  placeholder={'请输入IP'}
                  onChangeText={value => setIpValue(value)}
                  value={ipValue}
                  errorMessage={isIpValid ? '' : '格式错误'}
                  ref={ipInput}
                />
              </View>
              <View style={{ width: '15%' }}>
                <Input
                  containerStyle={{
                    borderBottomWidth: 0
                  }}
                  inputContainerStyle={{
                    height: 30,
                    marginLeft: -wdp(8),
                    marginRight: -wdp(8),
                    borderBottomWidth: 0
                  }}
                  inputStyle={{
                    fontSize: 15,
                    color: colors.grey2,
                    borderBottomWidth: 0
                  }}
                  // style={styles.text_input}  http://172.16.5.27:5001
                  placeholder={'端口'}
                  onChangeText={value => setPortValue(value)}
                  value={portValue}
                  errorMessage={isPortValid ? '' : '格式错误'}
                  ref={portInput}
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
                backgroundColor: colors.grey5
              }}>


              <Button
                type="clear"
                title="确定"
                titleStyle={{
                  color: colors.grey2
                }}
                buttonStyle={{ width: '100%' }}
                onPress={() => {

                  const isIpValidFlag =
                    validateIP(ipValue) || ipInput.current.shake();
                  const isPortValidFlag =
                    validatePort(portValue) || portInput.current.shake();

                  setIsIpValid(isIpValidFlag)
                  setIsPortValid(isPortValidFlag)

                  if (!isIpValidFlag || !isPortValidFlag) {
                    return
                  }

                  AsyncStorage.setItem('ipValue', ipValue)
                  AsyncStorage.setItem('portValue', portValue)
                  AsyncStorage.setItem('selectedHttp', selectedHttp)
                  setIsVisible(false)
                }}
              />

              <Button
                title="取消"
                type="clear"
                titleStyle={{
                  color: colors.grey2
                }}
                buttonStyle={{ width: '100%' }}
                onPress={() => {
                  setIsVisible(false)
                }}
              />
            </View>
          </View>


        </View>
      </Modal >

      <View style={{ flex: 2 }} />
    </View >
  );
}

export default Login

const styles = StyleSheet.create({
  container: {
    height: Dimensions.get('screen').height,
    backgroundColor: colors.feishu3
  },
  containerBody: {
    flex: 10,
    width: wdp(350),
    alignSelf: 'center',
    borderRadius: 10,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignContent: 'center',
  },
  containerMain: {
    width: wdp(300),
    height: 200,
    position: 'absolute',
    top: '-10%',
    left: '50%',
    marginTop: -100,
    marginLeft: -wdp(150),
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
    marginTop: 100,
    height: 40,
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
    top: 70,
    right: 50,
    color: 'white',
    fontSize: 40
  },
  modalSty: {
    margin: 5,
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
    height: 50,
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
  dropdown: {
    height: 25,
    width: 60,
    // backgroundColor: '#EEEEEE',
    // borderRadius: 22,
    // paddingHorizontal: 8,
  },
  imageStyle: {
    width: 1,
    height: 1,
  },
})