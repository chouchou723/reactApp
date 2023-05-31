import React, { useState, useRef, useEffect } from 'react';
import { Text, Button, Header } from '@rneui/themed';
import {
  TextInput,
  View,
  Alert,
  Modal,
  ScrollView, StyleSheet, Platform
} from 'react-native';
import { ConfirmUtil, fetchApi, TopMessageUtil, WarnningsKeyToValue } from '@utils'
import { getHeightDp, getWidthDp, getFontDp } from '@size';
import { colors } from '@config'
import { DetailRenderItem } from '@components/RenderItems';
import Icon from 'react-native-vector-icons/Ionicons';
import { ColorSchemeProvider, useDarkMode } from 'react-native-dynamic';
import { WaterMarkViewCom } from '@components'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { openSettings, PERMISSIONS, request } from 'react-native-permissions';


export default (props) => {
  const EnterRef = useRef()
  const [modalVisible, setModalVisible] = useState(false);
  const [errorInput, setErrorInput] = useState(false);
  const isDarkMode = useDarkMode()
  const [value, onChangeText] = React.useState('');
  const { route, navigation } = props
  const { top, bottom } = useSafeAreaInsets();
  const platform = global.os;
  const [deviceInfo,setDeviceInfo]= useState([]);
  const [deviceId,setDeviceId] =  useState('');
  const [deviceRight,setDeviceRight] =  useState(true);
//   console.log(route.params.item, 'route.params.item')
//   const item = {}
  const erweima = props?.route?.params?.code;
  const state = props?.route?.params?.state;
  useEffect(() => {
    const getApi1 = async () => {
       
            const res = await fetchApi({ url: erweima })
            const cs = (res.data[0])
            setDeviceId(cs.id);
            if(state==='deviceDown'&&cs.joinDataCenter){
                setDeviceInfo([
                    { name: '设备名称', value: cs.deviceName },
                    { name: '设备序列号', value: cs.serialNum||'-' },
                    { name: '设备IP', value: cs.ip||'-' },
                    { name: '设备类型', value: cs.joinDeviceType },
                    { name: '设备厂商', value: cs.manufacturer },
                    { name: '设备型号', value: cs.productName||'-' },
                { name: '使用状态', value: cs.usedState==='0'?'闲置':cs.usedState==='1'?'在用':cs.usedState==='2'?'报废':'维修' },
                    { name: '所在位置', value: cs.joinDataCenter+' ('+cs.startU+'U-'+cs.endU+'U)' }
                  ])
          }else if(state==='deviceDown'&&!cs.joinDataCenter){
            setDeviceInfo([
                { name: '设备名称', value: cs.deviceName },
                { name: '设备序列号', value: cs.serialNum||'-' },
                { name: '设备IP', value: cs.ip||'-' },
                { name: '设备类型', value: cs.joinDeviceType },
                { name: '设备厂商', value: cs.manufacturer },
                { name: '设备型号', value: cs.productName||'-' },
                { name: '使用状态', value: cs.usedState==='0'?'闲置':cs.usedState==='1'?'在用':cs.usedState==='2'?'报废':'维修' },
                { name: '所在位置', value: '设备尚未上架',color:colors.feishu8 }
              ])
            setDeviceRight(false)
          }else if(state==='deviceTrash'&&cs.usedState==='2'){
            setDeviceInfo([
                { name: '设备名称', value: cs.deviceName },
                { name: '设备序列号', value: cs.serialNum||'-' },
                { name: '设备IP', value: cs.ip||'-' },
                { name: '设备类型', value: cs.joinDeviceType },
                { name: '设备厂商', value: cs.manufacturer },
                { name: '设备型号', value: cs.productName||'-' },
                { name: '所在位置', value: cs.startU?(cs.joinDataCenter+' ('+cs.startU+'U-'+cs.endU+'U)'):'-' },
                { name: '纳管状态', value: cs.incorporateManagementStatus==='0'?'未纳管':'已纳管' },
                { name: '关联业务', value: cs.joinBussiness||'-' },
                { name: '使用状态', value: cs.usedState==='0'?'闲置':cs.usedState==='1'?'在用':cs.usedState==='2'?'报废':'维修' },

              ])
            setDeviceRight(false)
          }else{
            setDeviceInfo([
                { name: '设备名称', value: cs.deviceName },
                { name: '设备序列号', value: cs.serialNum||'-' },
                { name: '设备IP', value: cs.ip||'-' },
                { name: '设备类型', value: cs.joinDeviceType },
                { name: '设备厂商', value: cs.manufacturer },
                { name: '设备型号', value: cs.productName||'-' },
                { name: '所在位置', value: cs.startU?(cs.joinDataCenter+' ('+cs.startU+'U-'+cs.endU+'U)'):'-' },
                { name: '纳管状态', value: cs.incorporateManagementStatus==='0'?'未纳管':'已纳管' },
                { name: '关联业务', value: cs.joinBussiness||'-' },
                { name: '使用状态', value: cs.usedState==='0'?'闲置':cs.usedState==='1'?'在用':cs.usedState==='2'?'报废':'维修' },
              ])
          }
        

    }
    getApi1()

  }, [erweima])

  const userNameInput = useRef(null);
  const checkScan = (fromTo,type) => {//检查权限
    request(global.os === 'android' ? PERMISSIONS.ANDROID.CAMERA : PERMISSIONS.IOS.CAMERA).then((result) => {
      console.log(result);
      if (result !== 'granted') {
        console.log(ConfirmUtil.showModal)
        ConfirmUtil.showModal({
          title: '需要获得相机权限'
          , message: '请在设置中开启相机权限,以便扫描二维码', confirmBtnName: "设置", fnConfirm: jumpSystem, theme: isDarkMode
        })
      } else if (result === 'granted') {
        // if(deviceRight){//表示用户可能换扫设备
            navigation.replace('ScanQRCode', { fromPath: 'home', fromTo, })

        // }else{
        //     navigation.replace('ScanQRCode', { fromPath: 'home', fromTo, })

        // }
      }
    })
  }
  const blockAlarm = async () => {
    let formdata = new FormData();
    formdata.append("idStr", deviceId);
    formdata.append("comments", 'APP端下架设备');

    const res = await fetchApi({ url: '/assetManagement/putOffShelvesAsset', method: 'POST', data: formdata })

    if (res?.resultDesc === 'success') {
      TopMessageUtil.showLoading({ type: 'success', message: '下架成功!', time: 4000 })
      setTimeout(() => {
          checkScan('deviceDown')
        
      }, 1000);
      //   Alert.alert('屏蔽成功！')
    //   navigation.navigate('warnnings', { opt: String(+new Date()) })
    } else {
      TopMessageUtil.showLoading({ type: 'error', message: res?.resultDesc, time: 4000 })

      //   Alert.alert(res?.resultDesc)
    }
    ConfirmUtil.closeModal();
  }
  const trashDevice = async () => {
    let formdata = new FormData();
    formdata.append("id", deviceId);
    formdata.append("usedState", '2');
    formdata.append("comments", 'APP端报废设备');

    const res = await fetchApi({ url: '/assetManagement/updateUsedState', method: 'POST', data: formdata })

    if (res?.resultDesc === 'success') {
      TopMessageUtil.showLoading({ type: 'success', message: '报废成功!', time: 4000 })
      setTimeout(() => {
          checkScan('deviceTrash')
        
      }, 1000);
      //   Alert.alert('屏蔽成功！')
    //   navigation.navigate('warnnings', { opt: String(+new Date()) })
    } else {
      TopMessageUtil.showLoading({ type: 'error', message: res?.resultDesc, time: 4000 })

      //   Alert.alert(res?.resultDesc)
    }
    ConfirmUtil.closeModal();
  }
  const cancelOper = (type)=>{
    if(type){
        navigation.replace('Home')
    }else{
        navigation.goBack();

    }
  }
  const onPressLearnMore = (type) => {
    if(type==='deviceTrash'){
        ConfirmUtil.showModal({
            title: '报废设备',
            message: '确定要报废该设备吗?',
            confirmBtnName: '确定',
            fnConfirm: trashDevice,
            theme: isDarkMode
          })
    }else{

        ConfirmUtil.showModal({
          title: '下架设备',
          message: '确定要下架该设备吗?',
          confirmBtnName: '确定',
          fnConfirm: blockAlarm,
          theme: isDarkMode
        })
    }
  }

//   const submitProcess = async () => {
//     if (!value) {
//       setErrorInput(true)
//       return
//     }
//     let formdata = new FormData();
//     formdata.append("TreatmentPlan", value);
//     formdata.append("id", id);
//     let type = state === 'processed' ? 'update' : 'add'
//     formdata.append("type", type);
//     const res = await fetchApi({ url: '/warning/addTreatmentPlan', method: 'POST', data: formdata })
//     if (res?.resultDesc === 'success') {
//       setModalVisible(false);
//       onChangeText('')
//       TopMessageUtil.showLoading({ type: 'success', message: '处理成功!', time: 4000 });
//       //   Alert.alert('处理成功！')
//       navigation.navigate('warnnings', { opt: +new Date() })
//     } else {
//       TopMessageUtil.showLoading({ type: 'success', message: res?.resultDesc, time: 4000 });

//       //   Alert.alert(res?.resultDesc)
//     }
//   }
//   const onKeyPress = ({ nativeEvent }) => {
//     EnterRef.current = nativeEvent.key
//   }

  return (
    <WaterMarkViewCom>

      <View
        style={[styles.container]}>
        <ScrollView keyboardShouldPersistTaps={'always'}
          showsVerticalScrollIndicator={false}
          style={[styles.scrollViewSty]}>

          <DetailRenderItem
            data={ deviceInfo}
          />

        </ScrollView >

        <View style={[styles.scView, { paddingBottom: bottom * 0.5, backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite, }]}>
            {
              !deviceRight?  <>
              <Button
                onPress={()=>{checkScan(state)}}
                containerStyle={styles.containerStyle1}
                buttonStyle={styles.untreatedBgColor}
                titleStyle={styles.titleStyle}
                iconContainerStyle={styles.iconContainerStyle}
                icon={
                  <Icon
                    style={{ marginRight: getWidthDp(10) }}
                    name='qr-code-outline'
                    size={getFontDp(30)}
                    color={colors.pwhite}
                  />
                }
                title="重扫设备"
              />
              <Button
                onPress={() => cancelOper('home')}
                iconContainerStyle={styles.iconContainerStyle}
                buttonStyle={styles.leftComponentTitleStyle}
                containerStyle={styles.containerStyle}
                titleStyle={styles.titleStyle}
                icon={
                  <Icon
                    style={{ marginRight: getWidthDp(10) }}
                    name='md-close'
                    size={getFontDp(30)}
                    color={colors.pwhite}
                  />
                }
                title="取消"
              />
            </>:<>
          <Button
            onPress={() => onPressLearnMore(state)}
            containerStyle={styles.containerStyle1}
            buttonStyle={state==='deviceTrash'?styles.untreatedRightBgColor:styles.processedColor}
            titleStyle={styles.titleStyle}
            iconContainerStyle={styles.iconContainerStyle}
            icon={
              <Icon
                style={{ marginRight: getWidthDp(10) }}
                name={state==='deviceTrash'?"ios-trash-outline":'md-download-outline'}
                size={getFontDp(30)}
                color={colors.pwhite}
              />
            }
            title={state==='deviceTrash'?"报废":"下架"}
          />
           <Button
            onPress={()=>{checkScan(state,'cur')}}
            containerStyle={styles.containerStyle1}
            buttonStyle={styles.untreatedBgColor}
            titleStyle={styles.titleStyle}
            iconContainerStyle={styles.iconContainerStyle}
            icon={
              <Icon
                style={{ marginRight: getWidthDp(10) }}
                name='qr-code-outline'
                size={getFontDp(30)}
                color={colors.pwhite}
              />
            }
            title="重扫设备"
          />
        </>
          }
        
        </View>
      </View>
    </WaterMarkViewCom>
  )
}
const styles = StyleSheet.create({
  containerStyle: {
    flex: 1,
    height: getHeightDp(60),

  },
  containerStyle1: {
    flex: 1,
    height: getHeightDp(60),
    marginRight: getWidthDp(40)
  },
  titleStyle: {
    fontSize: getFontDp(25)
  },
  iconContainerStyle: {
    alignItems: 'center',
    marginRight: 10,
    backgroundColor: colors.red
  },
  processInput: {
    flex: 5,

    paddingLeft: getWidthDp(30),
    paddingRight: getWidthDp(30),
  },
  tipError: {
    paddingLeft: getWidthDp(30),
    marginTop: getHeightDp(10),
    color: colors.critical
  },
  adviceInput: {
    textAlignVertical: 'top',
    marginLeft: getHeightDp(20),
    marginRight: getHeightDp(20),
    marginTop: getHeightDp(40),

    height: getHeightDp(300),
    borderWidth: 1,
    paddingLeft: getWidthDp(20),
    paddingRight: getWidthDp(20),
  },
  scView: {
    width: '100%',
    paddingLeft: getWidthDp(40),
    paddingRight: getWidthDp(40),
    // paddingBottom: getHeightDp(40),
    height: getHeightDp(140),

    justifyContent: 'space-around',
    flexDirection: 'row',
    alignItems: 'center'
  },
  container: {
    flex: 1,
  },
  scrollViewSty: {
    flex: 1,

  },
  leftComponentTitleStyle: {
    backgroundColor: colors.grey100
  },
  untreatedBgColor: {
    backgroundColor: colors.feishu2
  },
  untreatedRightBgColor: {
    backgroundColor: colors.critical
  },
  processedColor: {
    backgroundColor: colors.feishu1
  },
  maskedColor: {
    backgroundColor: colors.ok
  },
  handlingSuggestionsTitleStyle: {

  }
})