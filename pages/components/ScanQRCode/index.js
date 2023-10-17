import { RNCamera } from 'react-native-camera';
import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  Animated,
  default as Easing,
  ImageBackground,
  PermissionsAndroid,
  Dimensions,
  View,
  Alert,
} from 'react-native';
import { Text } from '@rneui/themed';
import Icon from 'react-native-vector-icons/Ionicons';
import { getWidthDp, getHeightDp, getFontDp } from '@size';
import { color } from 'react-native-reanimated';
import { colors } from '@config';
import { request, requestMultiple, check, checkMultiple, RESULTS, PERMISSIONS } from 'react-native-permissions';
import { AlertModal } from '@components/Modal'


const ScanQRCode = (props) => {
  const { navigation, route } = props
  const { fromTo,cabInfo,deviceInfo } = route.params;
  console.log(cabInfo,'cabInfocabInfocabInfo')
  const [alertModalFlag, setAlertModalFlag] = useState(false);
  const [alertMessage, setAlertMessage] = useState('将二维码放入框内，即可自动扫描');

  const moveAnim = useRef(new Animated.Value(-2)).current;
const barCodeTypeList = fromTo==='deviceAccept'?[RNCamera.Constants.BarCodeType.code128,RNCamera.Constants.BarCodeType.code39,RNCamera.Constants.BarCodeType.code39mod43,RNCamera.Constants.BarCodeType.code93]:[RNCamera.Constants.BarCodeType.qr]
  useEffect(() => {

    startAnimation();
  }, []);

  //   //请求权限的方法
  //   const requestCameraPermission = async()=> {
  // }
  /** 扫描框动画*/
  const startAnimation = () => {
    Animated.sequence([
      Animated.timing(moveAnim, {
        toValue: fromTo==='deviceAccept'?100:300,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: false,
      }),
      Animated.timing(moveAnim, {
        toValue: -1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: false,
      }),
    ]).start(() => startAnimation());
  };
const backRoute=()=>{
    console.log(fromTo)
    if(fromTo==='deviceUp'){//首页设备上架
        if(!cabInfo){//代表首页过来,返回的话
         navigation.goBack()
            return
        }else{
            navigation.replace('deviceUp', { code: 'rackInfo',data:'',cabInfo,deviceInfo })
        }
  }else if(fromTo==='scanDevice'){//扫码设备上架
           navigation.replace('deviceUp', { code: 'rackInfo',data:'',cabInfo,deviceInfo })
  }else if(fromTo==='deviceDown'||fromTo==='deviceTrash'||fromTo==='deviceAccept'){
    navigation.goBack()
  }
}
  const onBarCodeRead = (result) => {
    if( result.bounds.origin[0].y<676&&result.bounds.origin[0].y>646){
        console.log('result', result,Dimensions.get('screen').height,Dimensions.get('screen'))

    }
    const { data, type, rawData } = result; //只要拿到data就可以了
    //扫码后的操作
    if (rawData) {
        console.log('data', data)
        console.log('fromTo', fromTo)
        if (fromTo === 'zichan_details') { // object
            navigation.replace(fromTo, { code: data })
        }else if(fromTo==='deviceUp'){//首页设备上架
            if(data.indexOf('/dataCenter/queryCabinet?page=1&limit=10&pid=')===-1){//假如扫的不是机柜二维码报错
                setAlertMessage('请扫描正确的机柜二维码!')
                return
            }
        navigation.replace(fromTo, { code: 'rackInfo',data,deviceInfo })
      }else if(fromTo==='scanDevice'){//扫码设备上架
        if(data.indexOf('/assetManagement/queryAssetsByCondition?guid=')===-1){//假如扫的不是设备二维码报错
            setAlertMessage('请扫描正确的设备二维码!')
            return
        }
        navigation.replace('deviceUp', {code: 'deviceInfo',data ,cabInfo})
      }else if(fromTo==='deviceDown'){//设备下架
        if(data.indexOf('/assetManagement/queryAssetsByCondition?guid=')===-1){//假如扫的不是设备二维码报错
            setAlertMessage('请扫描正确的设备二维码!')
            return
        }
        navigation.replace('deviceDown', {code:data,state:'deviceDown'})

      } else if(fromTo==='deviceTrash'){//设备报废
        if(data.indexOf('/assetManagement/queryAssetsByCondition?guid=')===-1){//假如扫的不是设备二维码报错
            setAlertMessage('请扫描正确的设备二维码!')
            return
        }
        navigation.replace('deviceTrash', {code:data,state:'deviceTrash'})

      } else if(fromTo==='deviceAccept'){
        // console.log()
      }else {
        navigation.replace(fromTo, { code: data })
      }
    }
  };

  return (
    <View style={styles.container}>


      {/* <AlertModal message={alertMessage} visable={alertModalFlag} time={3000} fn={setAlertModalFlag} /> */}
{/* <View style={fromTo==='deviceAccept'?styles.topModal:styles.topModal1}>

</View>
<View style={fromTo==='deviceAccept'?styles.bottomModal:styles.bottomModal1}>

</View> */}
      <RNCamera
        autoFocus={RNCamera.Constants.AutoFocus.on} /*自动对焦*/
        style={[styles.preview]}
        captureAudio={false}
        barCodeTypes={barCodeTypeList}
        type={RNCamera.Constants.Type.back} /*切换前后摄像头 front前back后*/
        flashMode={RNCamera.Constants.FlashMode.off} /*相机闪光模式*/
        onBarCodeRead={onBarCodeRead}>
        <View style={styles.RNCameraView} />

        <View style={styles.qrcodeView}>

          <ImageBackground
            source={require('./qrcode_bg1.png')}
            style={fromTo==='deviceAccept'?styles.qrcodeImg1:styles.qrcodeImg}>
            <Animated.View
              style={[styles.border, { transform: [{ translateY: moveAnim }] }]}
            />
          </ImageBackground>
          <Text style={styles.rectangleText}>
            {alertMessage}
          </Text>
          {/* <View
            style={{
              backgroundColor: 'rgba(0,0,0,0.5)',
              height: 200,
              width: 200,
            }}
          /> */}
        </View>

        {/* <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            width: 500,
            alignItems: 'center',
          }}>
          <Text style={styles.rectangleText}>
            将二维码放入框内，即可自动扫描
          </Text>
        </View> */}
      </RNCamera>
      <View style={styles.iconView}>
        <Icon
          name="close-circle-sharp"
          size={getFontDp(120)}
          color={colors.pwhite}
          onPress={backRoute}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  topModal:{
    position:'absolute',
    width: '100%',
    height:'50%',
    top:0,
    backgroundColor: 'transparent',
    transform:[{translateY:-getHeightDp(120)}],
    zIndex:10
  },
  topModal1:{
    position:'absolute',
    width: '100%',
    height:'50%',
    top:0,
    backgroundColor: 'transparent',
    transform:[{translateY:-getHeightDp(320)}],
    zIndex:10
  },
  bottomModal:{
    position:'absolute',
    width: '100%',
    height:'50%',
    bottom:0,
    backgroundColor: 'transparent',
    transform:[{translateY:getHeightDp(120)}],

    zIndex:10
  },
  bottomModal1:{
    position:'absolute',
    width: '100%',
    height:'50%',
    bottom:0,
    backgroundColor: 'transparent',
    transform:[{translateY:getHeightDp(320)}],

    zIndex:10
  },
  preview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'red'
  },
  rectangleContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  rectangle: {
    width: getWidthDp(400), height: getWidthDp(400),
    borderWidth: 1,
    borderColor: '#fcb602',
    backgroundColor: 'transparent',
    borderRadius: 10,
  },
  rectangleText: {
    flex: 0,
    color: '#fff',
    marginTop: getWidthDp(40),
  },
  border: {
    flex: 0,
    width: getWidthDp(600),
    height: getHeightDp(3),
    backgroundColor: '#4ad991',
    // borderRadius: 50,
  },
  RNCameraView: {
    width: Dimensions.get('screen').width,
    height: Dimensions.get('screen').height,
    top: 0,
    left: 0,
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  qrcodeView: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  qrcodeImg: {
    width: getWidthDp(600),
    height: getWidthDp(600),
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10
  },
  qrcodeImg1:{
    width: getWidthDp(600),
    height: getWidthDp(200),
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10
  },
  iconView: {
    zIndex: 1000,
    position: 'absolute',
    bottom: 25,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  }
});

export default ScanQRCode;