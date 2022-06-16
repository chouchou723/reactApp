import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  //   Alert,
  Image,
  //   ToastAndroid,
  StatusBar,
  //   BackHandler,
  //   TouchableHighlight,
  Dimensions,
  Keyboard
} from 'react-native';
import {
  Input,
  Button,
  CheckBox,
  //   Overlay,
  Text
} from 'react-native-elements';
import Modal from "react-native-modal";
import { SelectCountry } from 'react-native-element-dropdown';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-community/async-storage';
// const allInfo = require('../../../global');
import { getLoginFetch,LoadingUtil } from '../../../utils'
import colors from '../../config/colors'
// import { GlobalContext } from '../../../globalContext'
import { getWidthDp, getHeightDp, getFontDp } from '../../../size';
import AlertModal from '../../components/AlertModal'
import {
  useSafeAreaInsets,
  // useSafeAreaFrame,
  // SafeAreaInsetsContext,SafeAreaView
} from 'react-native-safe-area-context';
//   import { StatusBar } from 'react-native';
// import { color } from 'react-native-reanimated';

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
  const [isLoading, setLoading] = useState(false);
  const [userName, setUserName] = useState('');
  const [password, setPassWord] = useState('');
  const [ipValue, setIpValue] = useState('');
  const [portValue, setPortValue] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [alertModalFlag, setAlertModalFlag] = useState(false);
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
  const { top } = useSafeAreaInsets();
  const mtpx = (Dimensions.get('screen').height - getHeightDp(1000)) / 2;
  // const {x, y, width, height} = useSafeAreaFrame();
  // console.log( useSafeAreaInsets(),statusBarHeight,'top')
  useEffect(() => {
    const getTokenFun = async () => {
      try {
        const token = await AsyncStorage.getItem('token')
        if (token) {
<<<<<<< HEAD
          //   navigation.navigate('Home')
=======
          navigation.navigate('Home')
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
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
      if (!ipValuev) {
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
    LoadingUtil.showLoading('账号登录中...');

    setIsUserNameValidMsg(userName ? '' : '用户名不能为空')
    setIsPassWordValidMsg(password ? '' : '密码不能为空')
    const isUseNameValidFlag =
      userName || userNameInput.current.shake();
    const isPasswordValidFlag =
      password?.length || passwordInput.current.shake();


    // setIsUserNameValid(isUseNameValidFlag)
    // setIsPassWordValid(isPasswordValidFlag)


    if (!isUseNameValidFlag || !isPasswordValidFlag) {
      return
    }

    if (!ipValue || !portValue) {
      setAlertModalFlag(true);
      setAlertMessage('请先设置代理服务器!');
      //   Toast("IP不能为空")
      return
    }
    // if (!portValue) {
    //   Toast("端口不能为空")
    //   return
    // }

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
    } else {
      // console.log(res?.resultDesc)
      setAlertModalFlag(true);
      setAlertMessage(res?.resultDesc);
      // setTimeout(() => {
      //     setAlertModalFlag(false);
      // }, 2000);
    }
    LoadingUtil.dismissLoading();
    setLoading(false)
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
    setIsVisible(true);
  }
  if (!isinit) {
    return null
  }
  return (
    <View style={{
      height: Dimensions.get('screen').height,
      backgroundColor: colors.feishu3,
      alignItems: 'center',
      justifyContent: 'flex-start',
      paddingTop: mtpx
    }}>
      <StatusBar
        barStyle='dark-content'
        backgroundColor={(modalvisible || isVisible) ? "rgba(0, 0, 0, 0.8)" : "rgba(0, 0, 0, 0)"}
      >
      </StatusBar>
      <AlertModal message={alertMessage} visable={alertModalFlag} time={3000} fn={setAlertModalFlag} />
      <Modal
        testID={'modal1'}
        isVisible={modalvisible}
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
          width: getWidthDp(650), marginTop: mtpx - top,
          height: getHeightDp(1000),
        }}>
          <Icon
            style={{
              color: colors.white,
              position: 'absolute',
              bottom: getHeightDp(20),
              right: getWidthDp(50),
            }}
            name="gear"
            size={28}
            color={colors.grey500}
            onPress={switchModal}
          />
          <View style={styles.guideTEXT}>
<<<<<<< HEAD
            <Text >请先设置代理服务器!</Text>
            <Icon
              name="hand-o-right"
              size={28}
              color='#696969' />

=======
          <Text >请先设置代理地址!</Text>
            <Icon
            name="hand-o-right"
            size={28}
            color={colors.grey500} />
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
          </View>
        </View>
      </Modal>
      <View style={styles.containerBody}>
<<<<<<< HEAD

        <Text style={styles.title}>HALO</Text>
        <Image source={require('./images/bg.png')} style={styles.style_image} />
        <View style={{ height: getHeightDp(500) }} >
=======
        <Image source={require('./images/bg.png')} style={styles.style_image} />
        <Text style={styles.title}>HALO</Text>
        <View style={{ height:getHeightDp(500) }} >
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
          <View style={styles.containerMain}>
            <Input
              // inputContainerStyle={{ borderBottomColor: colors.grey4 }}
              ref={userNameInput}
              containerStyle={styles.text_input}
<<<<<<< HEAD
              inputContainerStyle={{ borderBottomColor: colors.greyOutline, height: getHeightDp(60) }}
              inputStyle={styles.inputStyle}
              placeholder={'请输入账号'}
              placeholderTextColor='#c0c4cc'
              returnKeyType={"next"}
              onSubmitEditing={() => passwordInput.current.focus()}
=======
              inputContainerStyle={styles.inputUserPwd}
              inputStyle={styles.inputStyle}
              placeholder={'请输入账号'}
              placeholderTextColor={colors.grey100}
              returnKeyType = {"next"}
              onSubmitEditing={()=>passwordInput.current.focus()}
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
              onChangeText={userName => setUserName(userName)}
              value={userName}
              errorMessage={userName ? '' : isUserNameValidMsg}
            />
            <Input
              ref={passwordInput}
              secureTextEntry={true}
              containerStyle={styles.text_input2}
<<<<<<< HEAD
              inputContainerStyle={{ borderBottomColor: colors.greyOutline, height: getHeightDp(60) }}
=======
              inputContainerStyle={styles.inputUserPwd}
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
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
<<<<<<< HEAD
                marginTop: getHeightDp(30),
                alignSelf: 'flex-start'
=======
                // marginTop:getHeightDp(30),
                alignSelf:'flex-start'
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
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
            loading={isLoading}
            disabled={isLoading}
          />
          <Icon
            style={{
              position: 'absolute',
              bottom: getHeightDp(20),
              right: 0,
            }}
            name="gear"
            size={28}
            color={colors.grey500}
            onPress={switchModal}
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
            style={[styles.boxTitle]}
          >
<<<<<<< HEAD
            <Text style={{ fontSize: getFontDp(35) }}>代理服务器</Text>
=======
            <Text style={{fontSize:getFontDp(35)}}>代理地址</Text>
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
          </View>
          {/* <View
            style={[styles.box]}
          > */}

            <View style={{
            //   width: '100%',
              height:getHeightDp(80),
              flexDirection: 'row',
              justifyContent: 'space-around',
              marginTop:getHeightDp(10),
            //    alignItems: 'center',

            }}>
<<<<<<< HEAD
              <View style={styles.proxyTitle}>
                <Text style={{ color: colors.grey2, fontSize: getFontDp(32) }}>代理地址</Text>
              </View>
=======
              {/* <View style={styles.proxyTitle}>
                <Text style={{ color: colors.grey2,fontSize:getFontDp(32) }}>代理地址</Text>
              </View> */}
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc

              <SelectCountry
                // placeholder='http'
                // placeholderStyle={{
                //   fontSize:  getFontDp(30),
                //   color: colors.grey2
                // }}
                selectedTextStyle={{
                  fontSize: getFontDp(30),
                  color: colors.grey2,
                  //   width:100
                }}
                containerStyle={{
<<<<<<< HEAD
                  marginTop: getHeightDp(10),
                  width: getWidthDp(150)
=======
                    marginTop:getHeightDp(10),
                    width:getWidthDp(180)
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
                }}
                // inputSearchStyle={{
                //   fontSize: 15,
                //   color: colors.grey2
                // }}
                style={styles.dropdown}

                imageStyle={styles.imageStyle}
                maxHeight={getHeightDp(130)}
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
                    color: colors.grey2,
                  }}
                  maxLength={15}
                  returnKeyType = {"next"}
                  onSubmitEditing={()=>portInput.current.focus()}
                  // style={styles.text_input}  http://172.16.5.27:5001
                  placeholder={'IP地址'}
                  placeholderTextColor={colors.grey100}
                  onChangeText={value => setIpValue(value)}
                  value={ipValue}
                  errorMessage={isIpValid ? '' : '格式错误'}
                  errorStyle={{ fontSize: getFontDp(20), width: getWidthDp(100) }}
                  ref={ipInput}
                />
              </View>
              <View style={{ width: getWidthDp(50),height: getHeightDp(40),
}}>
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
                    color: colors.grey2,
                    borderBottomWidth: 0
                  }}
<<<<<<< HEAD
                  keyboardType="numeric"
=======
                 keyboardType="numeric"
                 onSubmitEditing={submitIp}
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
                  maxLength={4}
                  // style={styles.text_input}  http://172.16.5.27:5001
                  placeholder={'端口'}
                  placeholderTextColor={colors.grey100}
                  onChangeText={value => setPortValue(value)}
                  value={portValue}
                  errorMessage={isPortValid ? '' : '格式错误'}
                  errorStyle={{ fontSize: getFontDp(20), width: getWidthDp(100) }}
                  ref={portInput}
                />
              </View>
            </View>
            {/* <Text>格式为：http(s)://192.168.5.241:8080</Text> */}
          {/* </View> */}
          {/* <View
            style={[styles.box]}
          > */}
<<<<<<< HEAD
          <View
            style={{
              height: getHeightDp(80),
              flexDirection: 'row',
              justifyContent: 'space-around',
              backgroundColor: colors.white
            }}>
            <Button
              type="clear"
              title="确定"
              titleStyle={{
                color: colors.blue,
                fontWeight: 'bold',
              }}
              containerStyle={{ flex: 1, justifyContent: 'center' }}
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
                color: colors.blue
              }}
              containerStyle={{ flex: 1, justifyContent: 'center' }}
              onPress={() => {
                setIsVisible(false)
                Keyboard.dismiss();
              }}
            />
          </View>
=======
            <View
              style={{
               height:getHeightDp(80),
                flexDirection: 'row',
                justifyContent: 'space-around',
                backgroundColor: colors.white,
                borderRadius:5
              }}>
              <Button
                type="clear"
                title="取消"
                titleStyle={{
                  color: colors.blue,
                }}
                containerStyle={{ flex:1,justifyContent:'center' }}
                onPress={() => {
                    setIsVisible(false)
                    Keyboard.dismiss();
                }}
              />

              <Button
                title="确定"
                type="clear"
                titleStyle={{
                  color: colors.blue,
                  fontWeight:'bold',
                }}
                containerStyle={{ flex:1 ,justifyContent:'center'}}
                onPress={submitIp}
               
              />
            </View>
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
          {/* </View> */}


        </View>
      </Modal >

    </View >
  );
}

export default Login

const styles = StyleSheet.create({
<<<<<<< HEAD
  container: {
    height: Dimensions.get('screen').height,
    backgroundColor: colors.feishu3,
    alignItems: 'center',
    justifyContent: 'flex-start',
    // paddingTop:top

  },
  containerBody: {
    width: getWidthDp(650),
    height: getHeightDp(1000),
    borderRadius: 10,
=======
//   container: {
//     height: Dimensions.get('screen').height,
//     backgroundColor: colors.feishu3,
//       alignItems: 'center',
//             justifyContent: 'flex-start',
//             // paddingTop:top

//   },
  containerBody: {
    width: getWidthDp(650),
    height:getHeightDp(1000),
    borderRadius: 5,
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
    // marginTop:getHeightDp(150),
    backgroundColor: 'white',
    elevation: 15,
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
    backgroundColor: colors.white,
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
    alignItems: 'center'
  },
  inputUserPwd:{borderBottomColor:colors.greyOutline,height: getHeightDp(60),borderBottomWidth:0.5},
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
    right:getWidthDp(100),
    color: 'white',
    fontSize: getFontDp(80)
  },
  modalSty: {
    // margin: 5,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignContent: 'center',
    borderRadius:5
  },
  boxTitle: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: getHeightDp(20),
    marginBottom: getHeightDp(40)
  },
<<<<<<< HEAD
  box: {
    // width: '100%',
    // height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: getHeightDp(10)
  },
=======
//   box: {
//     // width: '100%',
//     // height: 100,
//     justifyContent: 'center',
//     alignItems: 'center',
//    paddingTop:getHeightDp(10)
//   },
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
  text_input: {
    width: getWidthDp(450),
    height: getHeightDp(70),
    padding: 0,
    marginTop: getHeightDp(10),
  },
  inputStyle: {
    // height: getHeightDp(70),
<<<<<<< HEAD
    padding: 0
=======
    padding:0,
    paddingLeft:getWidthDp(5)
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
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
<<<<<<< HEAD
    height: getHeightDp(40),
    width: getWidthDp(120),
    marginLeft: getWidthDp(20),
    marginRight: getWidthDp(20),
=======
    // height: getHeightDp(30),
    height: getHeightDp(32),

    width: getWidthDp(180),
    marginLeft:getWidthDp(20),
    marginRight:getWidthDp(20),
    paddingLeft:getWidthDp(20),
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
    // backgroundColor: '#EEEEEE',
    // borderRadius: 22,
    // paddingHorizontal: 8,
  },
  proxyTitle: {
    height: getHeightDp(40),
    marginLeft: getWidthDp(20),
    marginRight: getWidthDp(20)
  },
<<<<<<< HEAD
  ipView: {

    height: getHeightDp(40),
    // marginLeft: -wdp(8),
    // marginRight: -wdp(8),
    borderBottomWidth: 0

=======
  ipView:{
    height: getHeightDp(40),
        // marginLeft: -wdp(8),
        // marginRight: -wdp(8),
        borderBottomWidth: 0
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
  },
  portView: {
    height: getHeightDp(40),
<<<<<<< HEAD
    // marginLeft: -wdp(8),
    // marginRight: -wdp(8),
    borderBottomWidth: 0

=======
        // marginLeft: -wdp(8),
        // marginRight: -wdp(8),
        borderBottomWidth: 0
>>>>>>> 30463e57889637e5a482f1dc6d0920617dd8fdfc
  },
  imageStyle: {
    width: 0,
    height: 0,
  },
})