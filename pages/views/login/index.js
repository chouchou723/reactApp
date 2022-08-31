import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  //   Alert,
  Image,
  //   ToastAndroid,
  StatusBar,
  TouchableOpacity,
  //   BackHandler,
  //   TouchableHighlight,
  Dimensions,
  Keyboard,
  Platform
} from 'react-native';
import {
  Input,
  Button,
  CheckBox,
  //   Overlay,
  Text
} from '@rneui/themed';
import Modal from "react-native-modal";
import { SelectCountry } from 'react-native-element-dropdown';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-community/async-storage';
// const allInfo = require('../../../global');
import { LoadingUtil, fetchApi, TopMessageUtil } from '@utils'
import { colors } from '@config'
// import { GlobalContext } from '../../../globalContext'
import { getWidthDp, getHeightDp, getFontDp } from '@size';
// import { AlertModal } from '@components/Modal'
import {
  useSafeAreaInsets, useSafeAreaFrame
  // useSafeAreaFrame,
  // SafeAreaInsetsContext,SafeAreaView
} from 'react-native-safe-area-context';
import { DynamicValue, useDarkMode, useDynamicValue } from 'react-native-dynamic';
//   import { StatusBar } from 'react-native';
// import { color } from 'react-native-reanimated';
import Lottie from 'lottie-react-native';

// const statusBarHeight = StatusBar.currentHeight;

// const Toast = (info = '') => {
//   ToastAndroid.showWithGravityAndOffset(
//     info,
//     ToastAndroid.SHORT,
//     ToastAndroid.CENTER,
//     25,
//     50
//   );
// }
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
    lable: 'http://',

  },
  {
    value: 'https',
    lable: 'https://',

  },
];

function Login(props) {
  const { navigation } = props
  const [modalvisible, setModalvisible] = useState(false);
  //   const [isLoading, setLoading] = useState(false);
  const [userName, setUserName] = useState('');
  const [password, setPassWord] = useState('');
  const [ipValue, setIpValue] = useState('');
  const [portValue, setPortValue] = useState('');
  //   const [alertMessage, setAlertMessage] = useState('');
  //   const [alertModalFlag, setAlertModalFlag] = useState(false);
  const [ischecked, setIschecked] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  //   const [isUserNameValid, setIsUserNameValid] = useState(true);
  //   const [isPassWordValid, setIsPassWordValid] = useState(true);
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
  //   const [globalInfo, setGlobalInfo] = useContext(GlobalContext);
  const { top, bottom } = useSafeAreaInsets();
  const mtpx = (Dimensions.get('screen').height - getHeightDp(1000)) / 2 + 1.5 * bottom;
  // const {x, y, width, height} = useSafeAreaFrame();
  //   const {x, y, width, height,} = useSafeAreaFrame();
  console.log(useSafeAreaInsets(), 'top')
  const platform = global.os;
  const isDarkMode = useDarkMode()

  useEffect(() => {
    const getTokenFun = async () => {
      const token = await AsyncStorage.getItem('token');
      const userInfo = await AsyncStorage.getItem('userInfo')

      if (token) {
        global.userName = JSON.parse(userInfo).userName;
        setTimeout(() => {
          navigation.navigate('Home');
        }, 1000)
        setTimeout(() => {
          setIsInit(true)
        }, 2000)
      } else {
        setIsInit(true)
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
      const selectedHttpv = await AsyncStorage.getItem('selectedHttp')
      const ischeckedv = await AsyncStorage.getItem('ischecked')
      setUserName(userNamev)
      setPassWord(passwordv)
      setIpValue(ipValuev)
      setPortValue(portValuev)
      setSelectedHttp(selectedHttpv || 'http')
      setIschecked(!!ischeckedv)

      //   if (passwordv) {
      //     setIsPassWordValid(true)
      //   }
      //   if (userNamev) {
      //     setIsUserNameValid(true)
      //   }
      if (!ipValuev || !portValuev) {
        setModalvisible(true)
      }

    }

    init()

  }, [])
  const submitIp = () => {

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
  }

  const login = async () => {


    setIsUserNameValidMsg(userName ? '' : '用户名不能为空')
    setIsPassWordValidMsg(password ? '' : '密码不能为空')
    userName || userNameInput.current.shake();
    password || passwordInput.current.shake();


    // setIsUserNameValid(isUseNameValidFlag)
    // setIsPassWordValid(isPasswordValidFlag)


    if (!ipValue || !portValue) {
      TopMessageUtil.showLoading({ type: 'error', message: '请先设置代理服务器!', time: 3000 })
      //   setAlertModalFlag(true);
      //   setAlertMessage('请先设置代理服务器!');
      //   Toast("IP不能为空")
      return
    }
    if (!userName || !password) {
      return
    }

    // if (!portValue) {
    //   Toast("端口不能为空")
    //   return
    // }
    LoadingUtil.showLoading('账号登录中...');
    // setLoading(true)
    const ip = selectedHttp + '://' + ipValue + ':' + portValue

    let formdata = new FormData();
    formdata.append("userName", userName);
    formdata.append("password", password);


    const res = await fetchApi(
      {
        url: ip + '/dcmLogin/appLogin',
        method: 'POST',
        data: formdata
      }
    )

    // if (res?.resultCode === -2) {
    //   setIsUserNameValidMsg(res?.resultDesc)
    //   setIsUserNameValid(false)
    // }
    // if (res?.resultCode === -1) {
    //   setIsPassWordValidMsg(res?.resultDesc)
    //   setIsPassWordValid(false)
    // }


    if (res?.resultCode === 0) {
      AsyncStorage.setItem('userInfo', JSON.stringify(
        {
          userName: res?.data?.user?.userName,
          roleName: res?.data?.user?.roleName,
          phone: res?.data?.user?.phone,
          mail: res?.data?.user?.mail,
          domainType:res.data.user.domainType,
          color: 'feishu' + (Math.floor(Math.random() * 12) + 1)
        }
      ))
      global.userName = res?.data?.user?.userName;
      AsyncStorage.setItem('token', res?.data['X-Auth-Token']);
      AsyncStorage.setItem('ip', ip)
      if (!!ischecked) {
        AsyncStorage.setItem('userName', userName)
        AsyncStorage.setItem('password', password)
        AsyncStorage.setItem('ischecked', '1')
      } else {
        AsyncStorage.setItem('password', '')
        AsyncStorage.setItem('ischecked', '')
      }
      navigation.replace('Home')

    } else {
      TopMessageUtil.showLoading({ type: 'error', message: res?.resultDesc, time: 3000, mt: 20 + bottom })

      // console.log(res?.resultDesc)
      //   setAlertModalFlag(true);
      //   setAlertMessage(res?.resultDesc);
      LoadingUtil.dismissLoading();
      //   setLoading(false)
      // setTimeout(() => {
      //     setAlertModalFlag(false);
      // }, 2000);
    }
    // LoadingUtil.dismissLoading();
    // setLoading(false)
  }
  const initIpPort = async () => {
    const ipValuev = await AsyncStorage.getItem('ipValue')
    const portValuev = await AsyncStorage.getItem('portValue')
    const selectedHttpv = await AsyncStorage.getItem('selectedHttp')
    setIpValue(ipValuev)
    setPortValue(portValuev)
    setSelectedHttp(selectedHttpv || 'http')
  }
  const switchModal = () => {
    // console.log(1230)
    setModalvisible(false);
    initIpPort();
    setIsIpValid(true);
    setIsPortValid(true);
  }
  const openIpModal = () => {
    initIpPort();
    setIsIpValid(true);
    setIsPortValid(true);
    setIsVisible(true);
  }
  if (!isinit) {
    return <Lottie autoPlay source={require('../../home/components/lottieHomeIcon/icon/register.json')}></Lottie>
  }
  return (
    <View style={{
      height: Dimensions.get('screen').height,
      backgroundColor: colors.feishu3,
      alignItems: 'center',
      justifyContent: 'flex-start',
      paddingTop: mtpx - (bottom * 1.5)
    }}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={(modalvisible || isVisible) ? "rgba(0, 0, 0, 0.8)" : "rgba(0, 0, 0, 0)"}
      >
      </StatusBar>
      {/* <AlertModal message={alertMessage} visable={alertModalFlag} time={3000} fn={setAlertModalFlag} /> */}

      <View style={styles.containerBody}>
        <Image source={require('./images/bg.png')} style={styles.style_image} />
        <Text style={styles.title}>掌上智维</Text>
        <View style={{ height: getHeightDp(500) }} >
          <View style={styles.containerMain}>
            <Input
              // inputContainerStyle={{ borderBottomColor: colors.grey4 }}
              ref={userNameInput}
              containerStyle={styles.text_input}
              inputContainerStyle={styles.inputUserPwd}
              inputStyle={styles.inputStyle}
              placeholder={'请输入账号'}
              placeholderTextColor={colors.grey100}
              returnKeyType={"next"}
              onSubmitEditing={() => passwordInput.current.focus()}
              onChangeText={userName => setUserName(userName)}
              value={userName}
              errorMessage={userName ? '' : isUserNameValidMsg}
            />
            <Input
              ref={passwordInput}
              secureTextEntry={true}
              containerStyle={styles.text_input2}
              inputContainerStyle={styles.inputUserPwd}
              inputStyle={styles.inputStyle}
              placeholder={'请输入密码'}
              onSubmitEditing={login}
              placeholderTextColor={colors.grey100}
              onChangeText={password => setPassWord(password)}
              value={password}
              textContentType={'password'}
              errorMessage={password ? '' : isPassWordValidMsg}
            />
            <CheckBox
              title='记住密码'
              checked={ischecked}
              checkedIcon={<Icon
                name="check-square"
                size={getFontDp(38)}
                color={colors.feishu3}
              />}
              uncheckedIcon={
                <Icon
                  name="square-o"
                  size={getFontDp(40)}

                  color={colors.greyOutline}
                />
              }
              onPress={() => setIschecked(!ischecked)}
              containerStyle={{
                backgroundColor: 'transparent',
                borderColor: 'transparent',
                marginLeft: getWidthDp(30),
                // marginTop:getHeightDp(30),
                alignSelf: 'flex-start'
                // marginTop:-20
              }}
            />

          </View>
          <Button
            onPress={login}
            title='登     录'
            buttonStyle={styles.loginButton}
            // containerStyle={{ marginTop: getHeightDp(80) }}
            activeOpacity={0.8}
            titleStyle={styles.loginTextButton}
          />
          <TouchableOpacity
            onPress={openIpModal}
            style={{
              position: 'absolute',
              bottom: getHeightDp(20),
              right: 0,
            }}
            activeOpacity={0.5}>
            <Icon

              name="gear"
              size={getFontDp(50)}
              color={colors.grey500}

            />
          </TouchableOpacity>


        </View>
      </View>
      <Modal
        key='modalIp'
        isVisible={isVisible}
        backdropOpacity={0.8}
        animationIn="zoomInDown"
        animationOut="zoomOutUp"
        animationInTiming={1000}
        animationOutTiming={1000}
        backdropTransitionInTiming={1000}
        backdropTransitionOutTiming={1000}
        onRequestClose={() => {
            setIsVisible(false);
            initIpPort();
            Keyboard.dismiss();
        }}
      >

        <View style={[styles.modalSty, { backgroundColor: isDarkMode ? colors.dkGreyBgno : colors.pwhite }]}>
          <View
            style={[styles.boxTitle]}
          >
            <Text style={{ fontSize: getFontDp(35), color: isDarkMode ? colors.pwhite : colors.pblack }}>代理地址</Text>
          </View >
          {/* <View
            style={[styles.box]}
          > */}

          < View style={{
            //   width: '100%',
            height: getHeightDp(80),
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginTop: getHeightDp(10),
            //    alignItems: 'center',

          }
          }>
            {/* <View style={styles.proxyTitle}>
                <Text style={{ color: colors.pgrey2,fontSize:getFontDp(32) }}>代理地址</Text>
              </View> */}

            <SelectCountry
              // placeholder='http'
              // placeholderStyle={{
              //   fontSize:  getFontDp(30),
              //   color: colors.pgrey2
              // }}
              selectedTextStyle={{
                fontSize: getFontDp(30),
                color: isDarkMode ? colors.pwhite : colors.pgrey2
                //   width:100
              }}
              activeColor={isDarkMode ? colors.greysearch : colors.greyline}
              containerStyle={{
                marginTop: getHeightDp(10),
                width: getWidthDp(180),
                backgroundColor: isDarkMode ? colors.dkGreyBgno : colors.pwhite
              }}
              // inputSearchStyle={{
              //   fontSize: 15,
              //   color: colors.pgrey2
              // }}
              style={styles.dropdown}

              imageStyle={styles.imageStyle}
              maxHeight={(70)}
              value={selectedHttp}
              data={local_data}
              valueField="value"
              labelField="lable"
              // imageField="image"
              onChange={e => {
                setSelectedHttp(e.value);
              }}
            />


            <View style={{ width: getWidthDp(350) }}>
              <Input
                //   containerStyle={{
                //     borderBottomWidth: 0
                //   }}
                inputContainerStyle={styles.ipView}
                inputStyle={{
                  fontSize: getFontDp(30),
                  color: isDarkMode ? colors.pwhite : colors.pgrey2
                }}
                maxLength={15}
                keyboardType="numeric"
                returnKeyType={"next"}
                onSubmitEditing={() => portInput.current.focus()}
                // style={styles.text_input}  http://172.16.5.27:5001
                placeholder={'IP地址'}
                placeholderTextColor={isDarkMode ? colors.grey200 : colors.grey100}
                onChangeText={value => setIpValue(value)}
                value={ipValue}
                errorMessage={isIpValid ? '' : '格式错误'}
                errorStyle={{ fontSize: getFontDp(20), width: getWidthDp(100) }}
                ref={ipInput}
              />
            </View>
            <View style={platform === 'ios' ? { height: getHeightDp(40), width: getWidthDp(40), justifyContent: 'center' } : { width: getWidthDp(40), height: getHeightDp(40), }}>
              <Text>:</Text>

            </View>
            <View >
              <Input
                //   containerStyle={{
                //     borderBottomWidth: 0
                //   }}
                inputContainerStyle={styles.portView}
                inputStyle={{
                  fontSize: getFontDp(30),
                  color: isDarkMode ? colors.pwhite : colors.pgrey2,
                  borderBottomWidth: 0
                }}
                keyboardType="numeric"
                onSubmitEditing={submitIp}
                maxLength={5}
                // style={styles.text_input}  http://172.16.5.27:5001
                placeholder={'端口'}
                placeholderTextColor={isDarkMode ? colors.grey200 : colors.grey100}
                onChangeText={value => setPortValue(value)}
                value={portValue}
                errorMessage={isPortValid ? '' : '格式错误'}
                errorStyle={{ fontSize: getFontDp(20), width: getWidthDp(100) }}
                ref={portInput}
              />
            </View>
          </View >
          {/* <Text>格式为：http(s)://192.168.5.241:8080</Text> */}
          {/* </View> */}
          {/* <View
            style={[styles.box]}
          > */}
          <View
            style={{
              height: getHeightDp(80),
              flexDirection: 'row',
              justifyContent: 'space-around',
              backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite,
              borderRadius: 5
            }}>
            <Button
              type="clear"
              title="取消"
              titleStyle={{
                color: colors.grey100,
              }}
              containerStyle={{ flex: 1, justifyContent: 'center' }}
              onPress={() => {
                setIsVisible(false);
                initIpPort();
                Keyboard.dismiss();
              }}
            />

            <Button
              title="确定"
              type="clear"
              titleStyle={{
                color: colors.blue,
                fontWeight: 'bold',
              }}
              containerStyle={{ flex: 1, justifyContent: 'center' }}
              onPress={submitIp}

            />
          </View>
          {/* </View> */}


        </View >
      </Modal >
      <Modal
        key="modalhint"
        isVisible={modalvisible}
        onModalHide={() => { setIsVisible(true) }}
        backdropOpacity={0.8}
        animationIn="fadeIn"
        animationOut="fadeOut"
        animationInTiming={500}
        animationOutTiming={500}
        backdropTransitionInTiming={500}
        backdropTransitionOutTiming={500}
        style={{
          alignItems: 'center',
          margin: 0, padding: 0,
          justifyContent: 'flex-start'
        }}
      >
        <View style={{
          width: getWidthDp(650), marginTop: platform === 'ios' ? bottom ? mtpx - top - getHeightDp(8) : mtpx : mtpx - top,
          height: getHeightDp(1000),
        }}>
          <Icon
            style={{
              color: 'white',
              position: 'absolute',
              bottom: getHeightDp(20),
              right: getWidthDp(50),
            }}
            name="gear"
            size={getFontDp(60)}
            color={colors.grey500}
            onPress={switchModal}
          />
          <View style={styles.guideTEXT}>
            <Text >请先设置代理地址!</Text>
            <Icon
              name="hand-o-right"
              size={getFontDp(50)}
              color={colors.grey500} />
          </View >
        </View >
      </Modal >


    </View >
  );
}

export default Login

const styles = StyleSheet.create({
  //   container: {
  //     height: Dimensions.get('screen').height,
  //     backgroundColor: colors.feishu3,
  //       alignItems: 'center',
  //             justifyContent: 'flex-start',
  //             // paddingTop:top

  //   },
  containerBody: {
    width: getWidthDp(650),
    height: getHeightDp(1000),
    borderRadius: 5,
    // marginTop:getHeightDp(150),
    backgroundColor: 'white',
    elevation: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    alignItems: 'center',
  },
  guideView: {
    //   backgroundColor:colors.feishu11,
    width: getWidthDp(650),
    height: getHeightDp(1000),
    // marginTop:-36

  },
  guideTEXT: {
    width: getWidthDp(350),
    height: getHeightDp(100),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center'
  },
  containerMain: {
    width: getWidthDp(550),
    height: getHeightDp(300),
    // position: 'absolute',
    // top: '-10%',
    // left: '50%',
    marginTop: -getHeightDp(200),
    // marginLeft: -getWidthDp(150),
    borderRadius: 5,
    backgroundColor: 'white',
    elevation: 1.5,
    padding: getWidthDp(20),
    // justifyContent: 'space-around',
    elevation: 10,
    alignItems: 'center',

    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  inputUserPwd: { borderBottomColor: colors.greyOutline, height: getHeightDp(60), borderBottomWidth: 0.5 },
  loginButton: {
    backgroundColor: colors.feishu11,
    borderColor: 'transparent',
    borderWidth: 0,
    borderRadius: 5,
    // margin: 10,
    width: getWidthDp(550),
    marginTop: getHeightDp(80),
    height: getHeightDp(80),
  },
  loginTextButton: {
    // fontSize: 18,
    color: 'white',
    // fontWeight: 'bold',
  },
  style_image: {
    flex: 1,
    borderRadius: 5,
    height: '100%',
    width: '100%',
  },
  title: {
    // zIndex: 99,
    position: 'absolute',
    top: getHeightDp(120),
    right: getWidthDp(100),
    color: 'white',
    fontSize: getFontDp(80)
  },
  modalSty: {
    // margin: 5,

    justifyContent: 'center',
    alignContent: 'center',
    borderRadius: 5
  },
  boxTitle: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: getHeightDp(20),
    marginBottom: getHeightDp(40),
  },
  //   box: {
  //     // width: '100%',
  //     // height: 100,
  //     justifyContent: 'center',
  //     alignItems: 'center',
  //    paddingTop:getHeightDp(10)
  //   },
  text_input: {
    width: getWidthDp(450),
    height: getHeightDp(70),
    padding: 0,
    marginTop: getHeightDp(10),
  },
  inputStyle: {
    // height: getHeightDp(70),
    padding: 0,
    paddingLeft: getWidthDp(5)
  },
  text_input2: {
    width: getWidthDp(450),
    height: getHeightDp(70),
    marginTop: getHeightDp(30),
  },
  //   style_text_login: {
  //     width: '80%',
  //     backgroundColor: '#63B8FF',
  //     marginTop: 40,
  //     height: 45,
  //     borderRadius: 25,
  //     justifyContent: 'center',
  //     alignItems: 'center',
  //     alignSelf: 'center'
  //   },
  //   image: {
  //     flex: 1,
  //     resizeMode: "cover",
  //     justifyContent: "center"
  //   },
  dropdown: {
    // height: getHeightDp(30),
    height: getHeightDp(40),
    width: getWidthDp(180),
    marginLeft: getWidthDp(20),
    marginRight: getWidthDp(20),
    paddingLeft: getWidthDp(20),

    // backgroundColor: '#EEEEEE',
    // borderRadius: 22,
    // paddingHorizontal: 8,
  },
  proxyTitle: {
    height: getHeightDp(40),
    marginLeft: getWidthDp(20),
    marginRight: getWidthDp(20)
  },
  ipView: {
    height: getHeightDp(40),
    // marginLeft: -wdp(8),
    // marginRight: -wdp(8),
    borderBottomWidth: 0
  },
  portView: {
    height: getHeightDp(40),
    // marginLeft: -wdp(8),
    // marginRight: -wdp(8),
    borderBottomWidth: 0
  },
  imageStyle: {
    width: 0,
    height: 0,
  },
})