import * as React from 'react';
import { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity
} from 'react-native';
import { getFetch, postFetch } from '../../../../../utils'
import { Text, Button } from 'react-native-elements'
import CascadePickerCom from '../../../../components/CascadePickerCom'

import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../../../../config/colors';
import { getHeightDp, getWidthDp } from '../../../../../size';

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
      const res = await getFetch(`/assetManagement/queryDeviceClassifyByRole`, navigation)
      const cs = getList(res.data)
      setzclxdata(cs)
    }
    const getApi2 = async () => {
      const res = await getFetch(`/assetManagement/queryManufacturerTree`, navigation)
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

    const res = await postFetch('/assetManagement/addOrUpdateAsset', formdata, navigation)
    navigation.navigate('zichan', { opt: String(+new Date()) })
  }


  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <Button
        title="保存"
        type="clear"
        onPress={onPress}
      />
    });
  }, []);



  return <View style={{ backgroundColor: colors.bg1, flex: 1 }} >
    <View style={{ margin: getHeightDp(15) }}>
      <View style={styles.inputSty}>
        <View style={{ width: getWidthDp(65), flexDirection: 'row' }}>
          <Text style={{ color: 'red' }}>*</Text>
          <Text>资产名称</Text>
        </View>
        <TextInput
          style={styles.inputBorder}
          placeholder='请输入'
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
      {err1 ? <View>
        <Text style={{ color: 'red', marginLeft: getWidthDp(60) }}>{err1}</Text>
      </View> : null}

      <View style={styles.inputSty}>
        <View style={{ width: getWidthDp(65), flexDirection: 'row' }}>
          <Text> </Text>
          <Text>序列号</Text>
        </View>
        <TextInput
          style={styles.inputBorder}
          placeholder='请输入'
          onChangeText={text => setxlh(text)}
          value={xlh}
        />
        <Icon
          name="scan-outline"
          size={24}
          color='black'
          style={{ alignSelf: 'flex-end' }}
          onPress={() => navigation.navigate('ScanQRCode', { fromPath: 'zichan_add', fromTo: 'zichan_add' })}
        />
      </View>

      <View style={styles.inputSty}>
        <View style={{ width: getWidthDp(65), flexDirection: 'row' }}>
          <Text> </Text>
          <Text>资产IP</Text>
        </View>
        <TextInput
          style={styles.inputBorder}
          placeholder='请输入'
          onChangeText={text => setip(text)}
          value={ip}
        />
      </View>

      <View style={styles.selectSty}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ color: 'red' }}>*</Text>
          <Text>资产类型</Text>
          <TouchableOpacity onPress={() => onselect(1)}>
            <Text style={{ color: '#888888', marginLeft: getWidthDp(5) }}>
              {(zclx || []).map(it => it?.name).join('/') || '请选择'}
            </Text>
          </TouchableOpacity>
        </View>
        <Icon
          name="chevron-forward-outline"
          size={24}
          color='#808080'
          style={{ alignSelf: 'flex-end' }}
        />
      </View>
      {err2 ? <View>
        <Text style={{ color: 'red', marginLeft: getWidthDp(60) }}>{err2}</Text>
      </View> : null}

      <View style={styles.selectSty}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={{ color: 'red' }}>*</Text>
          <Text>资产厂商</Text>
          <TouchableOpacity onPress={() => onselect(2)}>
            <Text style={{ color: '#888888', marginLeft: getWidthDp(5) }}>
              {(zccs || []).map(it => it?.name).join('/') || '请选择'}
            </Text>
          </TouchableOpacity>
        </View>

        <Icon
          name="chevron-forward-outline"
          size={24}
          color='#808080'
          style={{ alignSelf: 'flex-end' }}
        />
      </View>
      {err3 ? <View>
        <Text style={{ color: 'red', marginLeft: getWidthDp(60) }}>{err3}</Text>
      </View> : null}

      <View style={{ marginTop: getHeightDp(50) }}>
        <Text style={styles.fontSty}>说明:</Text>
        <Text style={styles.fontSty}>1.为保证后续可识别该资产,建议序列号和资产IP必填一个</Text>
        <Text style={styles.fontSty}>2.此处添加的资产默认状态为已接收</Text>
      </View>

      <CascadePickerCom
        modalVisible={isVisible}
        setModalVisible={setIsVisible}
        cascadesData={cascadesData}
        handleCancel={handleCancel}
        handleConfirm={handleConfirm}
        menuLevel={menuLevel}
      />
    </View>
  </View>
}

export default ZhiChanAdd

const styles = StyleSheet.create({
  inputSty: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputBorder: {
    flex: 1,
    borderColor: 'gray',
    borderBottomColor: '#000000',
    borderBottomWidth: 1,
  },
  selectSty: {
    marginTop: getHeightDp(20),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  fontSty: {
    fontSize: 10,
    color: '#888888'
  }
})