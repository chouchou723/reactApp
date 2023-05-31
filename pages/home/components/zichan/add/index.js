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

const ZhiChanAdd = (props) => {
  const isDarkMode = useDarkMode()

  const { navigation } = props
  const [zcmc, setzcmc] = useState('')
  const [xlh, setxlh] = useState('')
  const [ip, setip] = useState('')
  const [deviceUNumber, setdeviceUNumber] = useState('')
  const [zclx, setzclx] = useState('')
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
  const erweima = props?.route?.params?.code

  useEffect(() => {
    if (erweima) {
      setxlh(erweima)
    }
  }, [erweima])

  useEffect(() => {
    const getApi1 = async () => {
      const res = await fetchApi({ url: `/assetManagement/queryDeviceClassifyByRole` })
      const cs = getList(res.data)
      setzclxdata(cs)
    }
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
    getApi1()
    getApi2()
    getApi3()
  }, [])

  const onselect = (index) => {
    setsindex(index)
    setIsVisible(true)
    if (index === 1) {
      setmenuLevel(3)
    } else {
      setmenuLevel(1)
    }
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
  const handleConfirm = (dataArray) => {
    console.log(dataArray, '1221')
    if (sindex === 1) {//类型
      setzclx(dataArray)
      err2 && seterr2('')
      deviceUNumber && setdeviceUNumber('')
      zcxh && setzcxh('')
      let ii = dataArray.map(item => item.id);
      getqueryProduct(ii, zccs)
    } else if (sindex === 3) {//如果选了，需要赋值厂商和类型
      if (!dataArray[0].id) {
        zcxh && setzcxh('')
        deviceUNumber & setdeviceUNumber('')
        setIsVisible(false)
        return
      }
      setdeviceUNumber(dataArray[0].deviceUNum)
      let mid = dataArray[0].manufacturerId - 0;
      let mname = dataArray[0].simpleName;
      let classiyId = dataArray[0].classifyId - 0;//1
      let subClassId = dataArray[0].subClassId - 0;//2
      let flagId = dataArray[0].flagId - 0;//3
      let classiyIdName = dataArray[0].classLabel;//1
      let subClassIdName = dataArray[0].subLabel;//2
      let flagIdName = dataArray[0].flagLabel;//3
      let typeArr = [];
      if (flagId) {
        typeArr = [{ id: classiyId, name: classiyIdName }, { id: subClassId, name: subClassIdName }, { id: flagId, name: flagIdName },]
      } else if (subClassId) {
        typeArr = [{ id: classiyId, name: classiyIdName }, { id: subClassId, name: subClassIdName }, { id: 0, name: '' },]
      } else {
        typeArr = [{ id: classiyId, name: classiyIdName }, { id: 0, name: '' }, { id: 0, name: '' },]
      }
      setzclx(typeArr)//类型
      err2 && seterr2('')
      setzccs([{ id: mid, name: mname }])//厂商
      err3 && seterr3('')
      setzcxh(dataArray)
    } else {
      setzccs(dataArray)
      err3 && seterr3('')
      deviceUNumber && setdeviceUNumber('')
      zcxh && setzcxh('')
      let ii = zclx.length > 0 ? zclx.map(item => item.id) : [];
      // console.log(ii, 9090909)
      getqueryProduct(ii, dataArray)

    }
    setIsVisible(false)
  }

  const onPress = async () => {

    if (!zcmc) {
      seterr1('设备名称必填')
      return
    }
    if (!zclx) {
      seterr2('设备类型必填')
      return
    }
    if (!zccs) {
      seterr3('设备厂商必填')
      return
    }
    if (errIp || errUNumber) {
      return
    }
    const deviceType = (zclx || []).filter(ite => ite.id).map(it => it.id)?.join('-')
    const manufacturerId = (zccs || [])[0]?.id || ''
    const productName = (zcxh || [])[0]?.name || ''
    // console.log(deviceType, manufacturerId, productName)
    let formdata = new FormData();
    formdata.append('serialNum', xlh)
    formdata.append('deviceName', zcmc)
    formdata.append('ip', ip)
    formdata.append('deviceType', deviceType)
    formdata.append('manufacturerId', manufacturerId)
    formdata.append('productName', productName)
    formdata.append('assetStatus', 'receive')
    formdata.append('deviceUNumber', deviceUNumber || 1)
    formdata.append('usedState', 0)

    formdata.append('checked', false)
    formdata.append('powerSupplyStatus', 0)
    formdata.append('bussinessStatus', 0)

    const res = await fetchApi({ url: '/assetManagement/addOrUpdateAsset', method: 'POST', data: formdata })
    console.log(res)
    if (res.resultCode === 0) {
      TopMessageUtil.showLoading({ type: 'success', message: '新增成功!', time: 3000 })
      setTimeout(() => {
        navigation.navigate('zichan', { opt: String(+new Date()) })
      }, 500);

    }
    // navigation.navigate('zichan', { opt: String(+new Date()) }
    // )
  }


  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <Button
        title="保存"
        buttonStyle={{ width: getWidthDp(150) }}
        titleStyle={{ color: colors.feishu1, fontWeight: 'bold' }}
        type="clear"
        onPress={onPress}
      />
    });
  }, [zcmc, xlh, ip, zclx, zccs, zcxh, deviceUNumber]);



  return (

    <>

      <KeyboardAwareScrollView keyboardShouldPersistTaps={'always'}>
        <View style={[styles.container,]} >
          <View style={[styles.containerView, { backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite, }]}>
            <View style={styles.inputSty}>
              <View style={{ flexDirection: 'row' }}>
                <Text style={styles.requiredColor}>*</Text>
                <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>设备名称</Text>
              </View>
              <TextInput
                style={[styles.inputBorder, { color: isDarkMode ? colors.greyOutline : colors.pblack }]}
                placeholder='请输入设备名称'
                placeholderTextColor={useDynamicValue(colors.grey100, colors.grey200)}
                onChangeText={text => {
                  if (text) {
                    seterr1('')
                  } else {
                    seterr1('设备名称必填')
                  }
                  setzcmc(text)
                }}
                value={zcmc}
                errorMessage='ENTER A VALID ERROR HERE'
              />
            </View>

            <Text style={styles.errFontSize}>{err1}</Text>


            <View style={styles.inputSty}>
              <View style={{ flexDirection: 'row' }}>

                <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>序列号</Text>
              </View>
              <TextInput
                style={[styles.inputBorder, { color: isDarkMode ? colors.greyOutline : colors.pblack }]}
                placeholder='请输入设备序列号'
                placeholderTextColor={useDynamicValue(colors.grey100, colors.grey200)}
                onChangeText={text => setxlh(text)}
                value={xlh}
              />
            </View>

            <View style={styles.inputSty}>
              <View style={{ flexDirection: 'row' }}>
                <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>设备IP</Text>
              </View>
              <TextInput
                style={[styles.inputBorder, { color: isDarkMode ? colors.greyOutline : colors.pblack }]}

                placeholder='请输入设备IP'
                placeholderTextColor={useDynamicValue(colors.grey100, colors.grey200)}
                onChangeText={text => {
                  if (validateIP(text) || !text) {
                    seterrIp('')
                  } else {
                    seterrIp('IP格式错误')
                  }
                  setip(text)
                }}
                value={ip}
              />
            </View>
            <Text style={styles.errFontSize}>{errIp}</Text>
            <View style={styles.inputSty}>
              <View style={{ flexDirection: 'row' }}>

                <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>设备U数</Text>
              </View>
              <TextInput
                style={[styles.inputBorder, { color: isDarkMode ? colors.greyOutline : colors.pblack }]}

                placeholder='请输入设备U数'
                placeholderTextColor={useDynamicValue(colors.grey100, colors.grey200)}

                onChangeText={text => {
                  if (validatePort(text) || !text) {
                    seterrUNumber('')
                  } else {
                    seterrUNumber('请填写正确的U数')
                  }
                  setdeviceUNumber(text)
                }}
                value={deviceUNumber}
              />
            </View>
            <Text style={styles.errFontSize}>{errUNumber}</Text>
            <View style={styles.selectSty}>
              <View style={{ flexDirection: 'row', }}>
                <Text style={styles.requiredColor}></Text>
                <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>设备型号</Text>
                <TouchableOpacity onPressIn={() => { Keyboard.dismiss(); onselect(3) }}>
                  <View style={styles.zccsView}>

                    <Text style={[styles.zccsText, { color: isDarkMode ? !(zcxh[0]?.id) ? colors.grey200 : colors.greyOutline : !(zcxh[0]?.id) ? colors.grey100 : colors.pblack }]}>
                      {zcxh[0]?.id ? zcxh[0].name : '请选择'}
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
              <View style={{ flexDirection: 'row' }}>
                <Text style={styles.requiredColor}>*</Text>
                <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>设备类型</Text>
                <TouchableOpacity onPressIn={() => { Keyboard.dismiss(); onselect(1) }}>
                  <View style={styles.zccsView}>
                    <Text style={[styles.zclxText, { color: isDarkMode ? zclx.length === 0 ? colors.grey200 : colors.greyOutline : zclx.length === 0 ? colors.grey100 : colors.pblack }]}>
                      {(zclx || []).filter(im => im.id).map(it => it?.name).join('/') || '请选择'}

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

            <Text style={styles.errFontSize}>{err2}</Text>


            <View style={styles.selectSty}>
              <View style={{ flexDirection: 'row' }}>
                <Text style={styles.requiredColor}>*</Text>
                <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>设备厂商</Text>
                <TouchableOpacity onPressIn={() => { Keyboard.dismiss(); onselect(2) }}>
                  <View style={styles.zccsView}>

                    <Text style={[styles.zccsText, { color: isDarkMode ? zccs.length === 0 ? colors.grey200 : colors.greyOutline : zccs.length === 0 ? colors.grey100 : colors.pblack }]}>
                      {zccs.length > 0 ? zccs[0].name : '请选择'}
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
        cascadesData={cascadesData}
        handleCancel={handleCancel}
        handleConfirm={handleConfirm}
        menuLevel={menuLevel}
        selectValue={sindex === 1 ? zclx : sindex === 2 ? zccs : zcxh}
        setIsVisible={setIsVisible}
      />
    </>
  )
}

export default ZhiChanAdd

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
    borderBottomColor: colors.greyOutline,
    borderBottomWidth: 1,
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
  zccsText: {
    // color: colors.textColor,
    fontSize: getFontDp(30)
  },
  tipView: {
    marginTop: getHeightDp(50),
    marginBottom: getHeightDp(40)
  }
})