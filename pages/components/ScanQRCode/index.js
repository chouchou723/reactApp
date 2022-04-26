import { RNCamera } from 'react-native-camera';
import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  Animated,
  default as Easing,
  ImageBackground,
  View,
} from 'react-native';
import { Input, Button, CheckBox, Overlay, Text } from 'react-native-elements';
import { TouchableOpacity } from "react-native";
import Icon from 'react-native-vector-icons/FontAwesome';

const ScanQRCode = (props) => {
  const { navigation, route } = props
  const { formPath, fromTo } = route.params
  const moveAnim = useRef(new Animated.Value(-2)).current;
  useEffect(() => {
    startAnimation();
  }, []);

  /** 扫描框动画*/
  const startAnimation = () => {
    Animated.sequence([
      Animated.timing(moveAnim, {
        toValue: 200,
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

  const onBarCodeRead = (result) => {
    console.log('result', result)
    const { data, type, rawData } = result; //只要拿到data就可以了
    //扫码后的操作
    if (rawData) {
      console.log('data', data)
      console.log('fromTo', fromTo)
      if (fromTo === 'zichan_details') { // object
        navigation.replace(fromTo, { code: data })
      } else {
        navigation.replace(fromTo, { code: data })
      }
    }
  };

  return (
    <View style={styles.container}>

      <View style={{ zIndex: 1000, position: 'absolute', top: 25, left: 15 }}>
        <Icon
          name="arrow-circle-left"
          size={24}
          color='white'
          onPress={() => navigation.goBack()}
        />
      </View>

      <RNCamera
        autoFocus={RNCamera.Constants.AutoFocus.on} /*自动对焦*/
        style={[styles.preview]}
        type={RNCamera.Constants.Type.back} /*切换前后摄像头 front前back后*/
        flashMode={RNCamera.Constants.FlashMode.off} /*相机闪光模式*/
        onBarCodeRead={onBarCodeRead}>
        <View
          style={{
            width: 500,
            height: 220,
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}
        />

        <View style={[{ flexDirection: 'row' }]}>
          <View
            style={{
              backgroundColor: 'rgba(0,0,0,0.5)',
              height: 200,
              width: 200,
            }}
          />
          <ImageBackground
            source={require('./qrcode_bg.png')}
            style={{ width: 200, height: 200 }}>
            <Animated.View
              style={[styles.border, { transform: [{ translateY: moveAnim }] }]}
            />
          </ImageBackground>
          <View
            style={{
              backgroundColor: 'rgba(0,0,0,0.5)',
              height: 200,
              width: 200,
            }}
          />
        </View>

        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            width: 500,
            alignItems: 'center',
          }}>
          <Text style={styles.rectangleText}>
            将二维码放入框内，即可自动扫描
          </Text>
        </View>
      </RNCamera>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  preview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rectangleContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  rectangle: {
    height: 200,
    width: 200,
    borderWidth: 1,
    borderColor: '#fcb602',
    backgroundColor: 'transparent',
    borderRadius: 10,
  },
  rectangleText: {
    flex: 0,
    color: '#fff',
    marginTop: 10,
  },
  border: {
    flex: 0,
    width: 196,
    height: 2,
    backgroundColor: '#fcb602',
    borderRadius: 50,
  },
});

export default ScanQRCode;