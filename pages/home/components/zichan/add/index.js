import * as React from 'react';
import { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity
} from 'react-native';
import { fetchApi } from '@utils'
import { Text, Button } from '@rneui/themed'
import { CascadePickerCom } from '@components/Select'
import Icon from 'react-native-vector-icons/Ionicons';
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
      obj.list = []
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
  const [zclx, setzclx] = useState('')
  const [zccs, setzccs] = useState('')
  const [isVisible, setIsVisible] = useState(false);
  const [zclxdata, setzclxdata] = useState([]);
  const [zccsdata, setzccsdata] = useState([]);
  const [menuLevel, setmenuLevel] = useState(1);
  const [sindex, setsindex] = useState(1);
  const [err1, seterr1] = useState('');
  const [err2, seterr2] = useState('');
  const [err3, seterr3] = useState('');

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
      const cs = getList(res)
      setzccsdata(cs)
    }
    getApi1()
    getApi2()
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

  const cascadesData = sindex === 1 ? zclxdata : zccsdata

  const handleCancel = () => {
    setIsVisible(false)
  }

  const handleConfirm = (dataArray) => {
    if (sindex === 1) {
      setzclx(dataArray)
      seterr2('')
    } else {
      setzccs(dataArray)
      seterr3('')
    }
    setIsVisible(false)
  }

  const onPress = async () => {
    if (!zcmc) {
      seterr1('资产名称必填')
      return
    }
    if (!zclx) {
      seterr2('资产类型必填')
      return
    }
    if (!zccs) {
      seterr3('资产厂商必填')
      return
    }
    const deviceType = (zclx || []).map(it => it?.id)?.join('-')
    const manufacturerId = (zccs || [])[0]?.id

    let formdata = new FormData();

    formdata.append('serialNum', xlh)
    formdata.append('deviceName', zcmc)
    formdata.append('ip', ip)
    formdata.append('deviceType', deviceType)
    formdata.append('manufacturerId', manufacturerId)
    formdata.append('assetStatus', 'receive')
    formdata.append('deviceUNumber', 1)
    formdata.append('checked', false)
    formdata.append('powerSupplyStatus', 0)
    formdata.append('bussinessStatus', 0)
    formdata.append('deploymentStatus', 0)

    const res = await fetchApi({ url: '/assetManagement/addOrUpdateAsset', method: 'POST', data: formdata })
    console.log(res)
    // navigation.navigate('zichan', { opt: String(+new Date()) }
    // )
  }


  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <Button
        title="保存"
        titleStyle={{color:colors.feishu1,fontWeight:'bold'}}
        type="clear"
        onPress={onPress}
      />
    });
  }, [zcmc, xlh, ip, zclx, zccs]);



  return <>
    <View style={[styles.container, { backgroundColor: isDarkMode ? colors.dkGreyBg : colors.defaultGrey, }]} >

      <View style={styles.inputSty}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.requiredColor}>*</Text>
          <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>资产名称</Text>
        </View>
        <TextInput
          style={[styles.inputBorder, { color: isDarkMode ? colors.pwhite : colors.pblack }]}
          placeholder='请输入资产名称'
          placeholderTextColor={useDynamicValue(colors.grey100, colors.grey200)}
          onChangeText={text => {
            if (text) {
              seterr1('')
            } else {
              seterr1('资产名称必填')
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
          <Text> </Text>
          <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>序列号</Text>
        </View>
        <TextInput
          style={[styles.inputBorder, { color: isDarkMode ? colors.pwhite : colors.pblack }]}
          placeholder='请输入资产序列号'
          placeholderTextColor={useDynamicValue(colors.grey100, colors.grey200)}
          onChangeText={text => setxlh(text)}
          value={xlh}
        />
      </View>

      <View style={styles.inputSty}>
        <View style={{ flexDirection: 'row' }}>
          <Text> </Text>
          <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>资产IP</Text>
        </View>
        <TextInput
          style={[styles.inputBorder, { color: isDarkMode ? colors.pwhite : colors.pblack }]}

          placeholder='请输入资产IP'
          placeholderTextColor={useDynamicValue(colors.grey100, colors.grey200)}
          onChangeText={text => setip(text)}
          value={ip}
        />
      </View>

      <View style={styles.selectSty}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.requiredColor}>*</Text>
          <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>资产类型</Text>
          <TouchableOpacity onPressIn={() => onselect(1)}>
            <View style={styles.zclxView}>
              <Text style={[styles.zclxText, { color: isDarkMode ? colors.grey200 : colors.grey100 }]}>
                {(zclx || []).map(it => it?.name).join('/') || '请选择'}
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
          <Text style={{ fontSize: getFontDp(30), color: isDarkMode ? colors.pwhite : colors.pblack }}>资产厂商</Text>
          <TouchableOpacity onPressIn={() => onselect(2)}>
            <View style={styles.zccsView}>

              <Text style={[styles.zccsText, { color: isDarkMode ? colors.grey200 : colors.grey100 }]}>
                {(zccs || []).map(it => it?.name).join('/') || '请选择'}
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


      <View style={{ marginTop: getHeightDp(50) }}>
        <Text style={[styles.fontSty, { color: isDarkMode ? colors.grey100 : colors.grey200 }]}>说明:</Text>
        <Text style={[styles.fontSty, { color: isDarkMode ? colors.grey100 : colors.grey200 }]}>1.为保证后续可识别该资产,建议序列号和资产IP必填一个</Text>
        <Text style={[styles.fontSty, { color: isDarkMode ? colors.grey100 : colors.grey200 }]}>2.此处添加的资产默认状态为已接收</Text>
      </View>


    </View>
    <CascadePickerCom
      key={isDarkMode + 'fwf'}
      modalVisible={isVisible}
      cascadesData={cascadesData}
      handleCancel={handleCancel}
      handleConfirm={handleConfirm}
      menuLevel={menuLevel}
      setIsVisible={setIsVisible}
    />
  </>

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
    paddingLeft: getWidthDp(50),
    paddingRight: getWidthDp(50),
    paddingTop: getHeightDp(10)
  },
  requiredColor: {
    color: colors.red,
    marginRight: getWidthDp(10)
  },
  zclxView: {
    height: getHeightDp(30),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: getWidthDp(450),
    marginLeft: getWidthDp(50)
  },
  zclxText: {

    fontSize: getFontDp(30)
  },
  zccsView: {
    height: getHeightDp(30),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: getWidthDp(450),
    marginLeft: getWidthDp(50)
  },
  zccsText: {
    // color: colors.textColor,
    fontSize: getFontDp(30)
  }
})