import * as React from 'react';
import { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Keyboard
} from 'react-native';
import { fetchApi, TopMessageUtil } from '@utils'
import { Text, Button } from '@rneui/themed'
import { CascadePickerCom } from '@components/Select'
import Icon from 'react-native-vector-icons/Ionicons';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { colors } from '@config';
import { getFontDp, getHeightDp, getWidthDp } from '@size';
import { useDarkMode, useDynamicValue } from 'react-native-dynamic';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { openSettings, PERMISSIONS, request } from 'react-native-permissions';

const getList = (arr, arrList = []) => {
  arr.map(item => {
    const obj = {}
    obj.name = item.label
    obj.id = item.id
    arrList.push(obj)
    if (item.children) {
      obj.list = [{ name: '', id: 0 }]
      getList(item.children, obj.list)
    }
  })
  return arrList
}

const ZiChanUp = (props) => {
  const isDarkMode = useDarkMode()

  const { navigation } = props
  const [rackName,setRackName]=useState('');
  const[rackId,setRackId]=useState('');
  const[roomId,setRoomId]=useState('');
  const[datacenterId,setDatacenterId]=useState('');
const [emptyRackPosition,setEmptyRackPosition]=useState([]);

  const [zcid, setzcid] = useState('')
  const [zcmc, setzcmc] = useState('')
  const [xlh, setxlh] = useState('')
  const [ip, setip] = useState('')
  const [pid, setPid] = useState('')
  const [gid, setGid] = useState('')
  const [fid, setFid] = useState('')
  const [deviceStartU,setDeviceStartU]= useState('')
  const [deviceEndU,setDeviceEndU]= useState('')
  const [joinDataCenter,setjoinDataCenter]= useState('')
  const [deviceUNumber, setdeviceUNumber] = useState('')

  const [zclx, setzclx] = useState('');
  const [startU,setStartU] = useState([{}]);
  const [endU,setEndU] = useState('');
  const [zccs, setzccs] = useState('');
  const [zcxh, setzcxh] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [zclxdata, setzclxdata] = useState([]);
  const [zccsdata, setzccsdata] = useState([]);
  const [zcxhdata, setzcxhdata] = useState([]);
  const [menuLevel, setmenuLevel] = useState(1);
  const [sindex, setsindex] = useState(1);
  const [err1, seterr1] = useState('');
  const [errIp, seterrIp] = useState('');
  const [errUNumber, seterrUNumber] = useState('');
  //   const [cascadesData,setcascadesData] = useState([])

  const [err2, seterr2] = useState('');
  const [err3, seterr3] = useState('');
  const validateIP = ip => {
    const regexIP = /^((25[0-5]|2[0-4]\d|((1\d{2})|([1-9]?\d)))\.){3}(25[0-5]|2[0-4]\d|((1\d{2})|([1-9]?\d)))$/g;
    if (regexIP.test(ip)) {
      return true;
    }
    return false
  }
  const validatePort = port => {
    const regexPort = /^[1-9]+$/;
    if (regexPort.test(port)) {
      return true;
    }
    return false
  }
  const erweima = props?.route?.params?.code;
  const codeData = props?.route?.params?.data;
  const cabInfo =props?.route?.params?.cabInfo;
  const deviceInfo =props?.route?.params?.deviceInfo;
//   useEffect(() => {
//     const getApi1 = async () => {
//         console.log(erweima)
//       const res = await fetchApi({ url: '/'+erweima })
//       const cs = (res.data[0])
//       setRackName(cs.label)
//       setRackId(cs.id);
//       setRoomId(cs.pid);
//       setDatacenterId(cs.fid);
//     }
//     getApi1()

//   }, [cabInfo])
const getRackU = async(id,cs)=>{//获取剩余U位
    const res = await fetchApi({ url: `/dataCenter/queryULocation?id=${id}` });
    let array = [];
    let qul = Array.isArray(res.data) ? res.data : [];
    if (cs.pid == id) {//假如设备的机柜和当前机柜一致时,
      let nowDeviceUArray = [],
        length = cs.deviceUNumber,
        i = cs.startU;
      for (; nowDeviceUArray.push(i++) < length;) {}
      let ar = nowDeviceUArray.map(item => item + '');
      array = [...qul, ...ar].sort((a, b) => {
        return a - b;
      })
      console.log(cs.startU,id)
      setStartU([{id:cs.startU+'',name:cs.startU+''}])
      setEndU(cs.endU+'')
    } else {
      array = [...qul];
    }
    let a = array.map(item => {
      return {
        id: item,
        name: item
      }
    })
    // this.emptyRackPosition = a;

    // const cs = res.data.map(item => {
    //     return {
    //         id: item,
    //         name: item
    //     }
    // })//getList(res)
    // console.log(cs)
    setEmptyRackPosition(a)
}
  useEffect(() => {
    const getApi1 = async () => {
        console.log(erweima)
        
      
        if(!codeData){//back回来的
            if(cabInfo.rackId){//扫描设备时,如果携带了机柜信息,需要覆盖
                setRackName(cabInfo.rackName)
                setRackId(cabInfo.rackId);
                setRoomId(cabInfo.roomId);
                setDatacenterId(cabInfo.datacenterId);
            }
            if(deviceInfo.zcid){
                setzcid(deviceInfo.zcid);
                setzcmc(deviceInfo.zcmc)
                setxlh(deviceInfo.xlh||'-')
                setip(deviceInfo.ip||'-')
                setdeviceUNumber((deviceInfo.deviceUNumber+'')||'1');
                if(deviceInfo.deviceStartU){//是不是已经上架
                    setDeviceStartU(deviceInfo.deviceStartU||'')
                    setDeviceEndU(deviceInfo.deviceEndU||'')
                    setjoinDataCenter(deviceInfo.joinDataCenter||'')
                    setPid(deviceInfo.pid||'')
                }
                getRackU(cabInfo.rackId,{deviceUNumber:deviceInfo.deviceUNumber+'',
            startU:deviceInfo.deviceStartU,
            endU:deviceInfo.deviceEndU,
            pid:deviceInfo.pid
        })

            }

        }else{
            const res = await fetchApi({ url: codeData })
            const cs = (res.data[0])
            if(erweima==='rackInfo'){
               setRackName(cs.label)
               setRackId(cs.id);
               setRoomId(cs.pid);
               setDatacenterId(cs.fid);
               if(deviceInfo.zcid){
                   setzcid(deviceInfo.zcid);
                   setzcmc(deviceInfo.zcmc)
                   setxlh(deviceInfo.xlh||'-')
                   setip(deviceInfo.ip||'-')
                   setdeviceUNumber((deviceInfo.deviceUNumber+'')||'1');
                   if(deviceInfo.deviceStartU){//是不是已经上架
                       setDeviceStartU(deviceInfo.deviceStartU||'')
                       setDeviceEndU(deviceInfo.deviceEndU||'')
                       setjoinDataCenter(deviceInfo.joinDataCenter||'')
                       setPid(deviceInfo.pid||'')
                   }
                   getRackU(cs.id,{deviceUNumber:deviceInfo.deviceUNumber+'',
               startU:deviceInfo.deviceStartU,
               endU:deviceInfo.deviceEndU,
               pid:deviceInfo.pid
           })
   
               }
           }else if(erweima==='deviceInfo'){
               setzcid(cs.id);
               setzcmc(cs.deviceName)
               setxlh(cs.serialNum||'-')
               setip(cs.ip||'-')
               setdeviceUNumber((cs.deviceUNumber+'')||'1')
               if(cs.startU){//假如设备已经上架
                   setPid(cs.pid||'');
                   setDeviceStartU(cs.startU||'');
                   setDeviceEndU(cs.endU||'');
                   setjoinDataCenter(cs.joinDataCenter||'')
   
               }
               if(cabInfo.rackId){//扫描设备时,如果携带了机柜信息,需要覆盖
                   setRackName(cabInfo.rackName)
                   setRackId(cabInfo.rackId);
                   setRoomId(cabInfo.roomId);
                   setDatacenterId(cabInfo.datacenterId);
                   getRackU(cabInfo.rackId,cs)
               }
           }
        }

    }
    getApi1()

  }, [erweima])
//   useEffect(() => {
//     if(deviceInfo&&deviceInfo.name){
//         setxlh(cs.name)
//         setip(cs.ip)
//         setdeviceUNumber(cs.unumber)
//     }
//   }, [deviceInfo])
  useEffect(() => {
    const getApi2 = async () => {
      const res = await fetchApi({ url: `/assetManagement/queryManufacturerTree` })
      const cs = res.map(item => {
        return {
          id: item.id,
          name: item.label
        }
      })//getList(res)
      setzccsdata(cs)
    }
    const getApi3 = async () => {
      const res = await fetchApi({ url: `/systemSettings/queryDeviceTypeConfigByRole` })
      const cs = res.map(item => {
        return {
          ...item,
          id: item.id,
          name: item.deviceModel
        }
      })//getList(res)
      setzcxhdata([{ id: 0, name: '' }, ...cs])
    }
    // getApi1()
    getApi2()
    getApi3()
  }, [])

  const onselect = (index) => {
    if(zcid){
        setsindex(index)
        setIsVisible(true)
          setmenuLevel(1)
    }
  }
  const checkScan = (fromTo,cabInfo,deviceInfo) => {//检查权限
    request(global.os === 'android' ? PERMISSIONS.ANDROID.CAMERA : PERMISSIONS.IOS.CAMERA).then((result) => {
      console.log(result);
    //   if(fromTo==='deviceUp'){//测试用
    //     navigation.replace(fromTo, { code: '/dataCenter/queryCabinet?page=1&limit=10&pid=126&id=462',cabInfo:null,deviceInfo })
    //   }else if(fromTo==='scanDevice'){
    //     navigation.replace(fromTo, { code: '/assetManagement/queryAssetsByCondition?guid=9d5a694a-f43b-4449-a795-9801824cbe0e',cabInfo })

    //   }
      if (result !== 'granted') {
        console.log(ConfirmUtil.showModal)
        ConfirmUtil.showModal({
          title: '需要获得相机权限'
          , message: '请在设置中开启相机权限,以便扫描二维码', confirmBtnName: "设置", fnConfirm: jumpSystem, theme: isDarkMode
        })
      } else if (result === 'granted') {
        navigation.replace('ScanQRCode', { fromPath: 'home', fromTo,cabInfo,deviceInfo })
      }
    })
  }
  const cascadesData = sindex === 1 ? zclxdata : sindex === 3 ? zcxhdata : zccsdata

  const handleCancel = () => {
    setIsVisible(false)
  }
  const getqueryProduct = async (ii, mid) => {
    let data = {
      classifyId: ii[0],
      subClassId: ii[1] ? ii[1] : '',
      flagId: ii[2] ? ii[2] : '',
      manufacturerId: mid.length > 0 ? mid[0].id : ''
    }
    console.log(data, '898989')
    const res = await fetchApi({
      url: `/systemSettings/queryDeviceTypeConfigByRole?classifyId=${ii[0] ? ii[0] : ''}&subClassId=${ii[1] ? ii[1] : ''}&
      &flagId=${ii[2] ? ii[2] : ''}&manufacturerId=${mid.length > 0 ? mid[0].id : ''}`
    })
    const cs = res.length > 0 ? res.map(item => {
      return {
        ...item,
        id: item.id,
        name: item.deviceModel
      }
    }) : [{ id: 0, name: '无型号可选' }]//getList(res)
    setzcxhdata(cs)
  }
  const  checkEndU=(startu)=> { //计算结束U位
    setEndU('')
    let endU1 = (startu - 0) + (deviceUNumber - 0) - 1;
    let emptyArr =emptyRackPosition.map(item => item.name - 0);
    console.log(startu,deviceUNumber,endU1,emptyArr)
    for (let index = (startu - 0); index <= endU1; index++) {
      if (!emptyArr.includes(index)) { //设备所在的所有位置,如果空位不满足
        console.log(index,'index')

        setzclx('')
        setEndU('')
        seterr3('无法在该U位上上架设备!请重新选择!')
        return
      } else if (index === endU1) {
        console.log(endU1,'endU')
        setEndU(endU1+'')
      }
    }
  }
  const handleConfirm = (dataArray) => {
    console.log(dataArray, '1221')
    if (sindex === 1) {//起始U位
        setStartU(dataArray)
      err2 && seterr2('')
      checkEndU(dataArray[0].name);
    }
    setIsVisible(false)
  }
const resetDevice = ()=>{
    setzcid('');
    setzcmc('')
    setxlh('')
    setip('');
    setStartU([{}]);
    setEndU('');
    setPid('');
    setDeviceStartU('');
    setDeviceEndU('');
    setjoinDataCenter('')
}
  const onPress = async () => {

    if (!endU) {
        seterr3('请选择正确的U位上架!')
      return
    }
    if (!zcid) {
    //   seterr2('设备类型必填')
      return
    }
    // // const deviceType = (zclx || []).filter(ite => ite.id).map(it => it.id)?.join('-')
    // const manufacturerId = (zccs || [])[0]?.id || ''
    // const productName = (zcxh || [])[0]?.name || ''
    // // console.log(deviceType, manufacturerId, productName)
    let formdata = new FormData();
    formdata.append('id', zcid)
    formdata.append('globeId', datacenterId+'-'+roomId+'-'+rackId)
    formdata.append('deviceUNumber', deviceUNumber)
    formdata.append('startU', startU[0].id)
    formdata.append('endU', endU)
    formdata.append("comments", 'APP端上架设备');


    const res = await fetchApi({ url: '/assetManagement/putOnShelvesAsset', method: 'POST', data: formdata })
    console.log(res)
    if (res.resultCode === 0) {
      TopMessageUtil.showLoading({ type: 'success', message: '上架成功!', time: 3000 })
      setTimeout(() => {
       resetDevice()
      }, 500);

    }
    // navigation.navigate('zichan', { opt: String(+new Date()) }
    // )
  }


  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <Button
        title="上架"
        buttonStyle={{ width: getWidthDp(150) }}
        titleStyle={{ color: colors.feishu1, fontWeight: 'bold' }}
        type="clear"
        onPress={onPress}
      />
    });
  }, [zcid,rackId,startU,endU]);



  return (

    <>

      <KeyboardAwareScrollView keyboardShouldPersistTaps={'always'}>
        <View style={[styles.container,]} >
          <View style={[styles.containerView, { backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite, }]}>
            <View style={styles.inputSty}>
              <View style={{ flexDirection: 'row',justifyContent:'space-between' }}>
                <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>机柜名称</Text>
                <MaterialIcons
            name="qr-code-scanner"
            size={getFontDp(50)}
            color={isDarkMode ? colors.pwhite : colors.pblack}
            onPress={()=>{checkScan('deviceUp',{rackName,rackId,roomId,datacenterId},{zcid,zcmc,xlh,ip,deviceUNumber,deviceStartU,deviceEndU,pid,joinDataCenter})}}
          />
              </View>
              <TextInput
                style={[styles.inputBorder, { color: isDarkMode ? colors.greyOutline : colors.pblack }]}
              editable={false}
                value={rackName}
              />
            </View>
            <View style={styles.inputSty}>
                
              <View style={{ flexDirection: 'row',justifyContent:'space-between' }}>
                <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>上架设备信息</Text>
              
                <MaterialIcons
            name="qr-code-scanner"
            size={getFontDp(50)}
            color={colors.feishu2}
            onPress={()=>{checkScan('scanDevice',{rackName,rackId,roomId,datacenterId},{zcid,zcmc,xlh,ip,deviceUNumber,deviceStartU,deviceEndU,pid,joinDataCenter})}}
          />
              </View>
              {(xlh==='')?(  <View>
              <Text style={styles.hintCode}>点击右侧图标,扫描设备二维码</Text>
              </View>):(
                  <View >
                    <View style={{ minHeight:getHeightDp(50),flexDirection: 'row',alignItems:'center' }}>
                <Text style={styles.inputTitle}>设备名称：</Text>
                  <Text
                    style={[styles.inputBorder1,{ color: isDarkMode ? colors.greyOutline : colors.pblack }]}
                  >
                      {zcmc}
                    </Text>
                    </View>
                    <View style={{ minHeight:getHeightDp(50),flexDirection: 'row',alignItems:'center' }}>
                <Text style={styles.inputTitle}>设备序列号：</Text>
                <Text
                    style={[ styles.inputBorder1,{ color: isDarkMode ? colors.greyOutline : colors.pblack }]}
                  >
                      {xlh}
                    </Text>
                </View>
                <View style={{ minHeight:getHeightDp(50),flexDirection: 'row',alignItems:'center' }}>
                <Text style={styles.inputTitle}>设备IP：</Text>
                <Text
                    style={[ styles.inputBorder1,{ color: isDarkMode ? colors.greyOutline : colors.pblack }]}
                  >
                      {ip}
                    </Text>
                </View>
                <View style={{ minHeight:getHeightDp(50),flexDirection: 'row',alignItems:'center' }}>
                <Text style={styles.inputTitle}>设备U数：</Text>
                <Text
                    style={[styles.inputBorder1,{ color: isDarkMode ? colors.greyOutline : colors.pblack }]}
               
                  >
                    {deviceUNumber}
                    </Text>
                </View>
                {deviceEndU?(
                    <View style={{minHeight:getHeightDp(50),flexDirection: 'row',alignItems:'center' }}>
                <Text style={styles.inputTitle}>已上架位置：</Text>
                <Text
                    style={[styles.inputBorder1,{color: isDarkMode ? colors.greyOutline : colors.pblack }]}
                  >
                    {joinDataCenter+' ('+deviceStartU+'U-'+deviceEndU+'U)' }
                    </Text>
                </View>):null}
                   
                  
                 
                  </View>
              )}
            
            
            </View>
            
            <View style={styles.selectSty}>
              <View style={{ flexDirection: 'row', }}>
              <Text style={styles.requiredColor}>*</Text>
                <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>起始U位</Text>
                <TouchableOpacity onPressIn={() => { Keyboard.dismiss(); onselect(1) }}>
                  <View style={styles.zccsView}>

                    <Text style={[styles.zccsText, { color: isDarkMode ? !startU[0].id ? colors.grey200 : colors.greyOutline : !startU[0].id ? colors.grey100 : colors.pblack }]}>
                      {startU[0].id ? startU[0].id : '请选择'}
                    </Text>

                    <Icon
                      name="chevron-forward-outline"
                      size={getFontDp(40)}
                      color={colors.grey4}
                      style={{ alignSelf: 'flex-end' }}
                    />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.selectSty}>
              <View style={{ flexDirection: 'row', }}>
              <Text style={styles.requiredColor}>*</Text>
                <Text style={{ fontSize: getFontDp(30),color: isDarkMode ? colors.pwhite : colors.pblack }}>结束U位</Text>
                  <View style={styles.zccsView1}>
                  <TextInput
                style={[styles.inputBorder2, { fontSize: getFontDp(30), color: isDarkMode ? colors.greyOutline : colors.pblack }]}
              editable={false}
                value={endU}
              />
                  </View>
              </View>
            </View>
            <Text style={styles.errFontSize}>{err3}</Text>


            <View style={styles.tipView}>
              <Text style={[styles.fontSty, { color: isDarkMode ? colors.grey100 : colors.grey200 }]}>说明:</Text>
              <Text style={[styles.fontSty, { color: isDarkMode ? colors.grey100 : colors.grey200 }]}>1.为保证后续可识别该设备,建议序列号和设备IP必填一个</Text>
              <Text style={[styles.fontSty, { color: isDarkMode ? colors.grey100 : colors.grey200 }]}>2.此处添加的设备默认状态为已接收</Text>
            </View>

          </View>
        </View>
      </KeyboardAwareScrollView>
      <CascadePickerCom
        key={isDarkMode + 'fwf'}
        modalVisible={isVisible}
        cascadesData={emptyRackPosition}
        handleCancel={handleCancel}
        handleConfirm={handleConfirm}
        menuLevel={menuLevel}
        selectValue={startU}
        setIsVisible={setIsVisible}
      />
    </>
  )
}

export default ZiChanUp

const styles = StyleSheet.create({

  errFontSize: {
    color: colors.red,
    fontSize: getFontDp(20),
    marginTop: -getHeightDp(20)
  },
  inputSty: {
    marginVertical: getHeightDp(20)
  },
  inputBorder: {
    height: getHeightDp(80),
    fontWeight:'bold',
    borderBottomColor: colors.greyOutline,
    borderBottomWidth: 1,
  },
  inputBorder2:{
    height: getHeightDp(80),

  },
inputTitle:{
    fontWeight:'bold',
    // marginLeft:getWidthDp(30)
},
  inputBorder1:{
    width:'80%',
    // height: getHeightDp(80),

  },
  hintCode:{
    color:colors.feishu8,
    marginTop:getHeightDp(20)
  },
  selectSty: {
    marginVertical: getHeightDp(20),
    marginTop: getHeightDp(30),

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  fontSty: {
    fontSize: getFontDp(24),

  },
  container: {

    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  containerView: {
    // height: getHeightDp(1000),
    width: getWidthDp(700),
    borderRadius: 10,
    paddingLeft: getWidthDp(40),
    paddingRight: getWidthDp(40),
    paddingTop: getHeightDp(20),
    marginTop: getHeightDp(40),
  },
  requiredColor: {
    color: colors.red,
    marginRight: getWidthDp(10),
    width: 10,
  },
  // zclxView: {
  //   height: getHeightDp(35),
  //   paddingRight: getWidthDp(20),
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   justifyContent: 'space-between',
  //   width: getWidthDp(450),
  //   marginLeft: getWidthDp(50)
  // },
  zclxText: {

    fontSize: getFontDp(30)
  },
  zccsView: {
    height: getHeightDp(35),
    paddingRight: getWidthDp(20),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: getWidthDp(450),
    marginLeft: getWidthDp(50)
  },
  zccsView1:{
    height: getHeightDp(35),
    // paddingRight: getWidthDp(20),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // width: getWidthDp(450),
    marginLeft: getWidthDp(42),
  },
  zccsText: {
    // color: colors.textColor,
    fontSize: getFontDp(30)
  },
  tipView: {
    marginTop: getHeightDp(50),
    marginBottom: getHeightDp(40)
  }
})