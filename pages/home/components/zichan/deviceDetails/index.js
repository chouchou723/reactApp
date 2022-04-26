import React, { useEffect, useState } from 'react';
import { Button, TextInput, View, Image, StyleSheet, TouchableHighlight, Alert, Modal, ScrollView } from 'react-native';
import { getFetch, getFetchByUrl } from '../../../../../utils'
import { Text } from 'react-native-elements';
import ZcGj from '../../../../pages/zcgj'

export default (props) => {
  const guid = props.route.params.guid
  const code = props.route.params.code  // 序列号
  const { navigation } = props
  const [info, setInfo] = useState({})

  const getApi = async (label, value) => {
    const res = await getFetch(`/assetManagement/queryAssetsByCondition?${[label]}=${value}`, navigation)
    setInfo(res.data[0])
  }
  const getUrl = async (url) => {
    const res = await getFetchByUrl(url, navigation)
    setInfo(res.data[0])
  }

  useEffect(() => {
    if (guid) {
      getApi('guid', guid)
    }
    if (code) {
      getUrl(code)
    }
  }, [guid, code])

  console.log('info++++', info)
  return (
    <ZcGj info={info} />
    // <ScrollView
    //   showsVerticalScrollIndicator={false}
    //   style={{ flex: 1, color: 'black' }}>
    //   <View style={styles.container}>
    //     <View style={styles.row1}>
    //       <Text style={styles.title}>基本信息</Text>
    //       <View style={styles.row}>
    //         <Text>资产名称</Text>
    //         <Text>{info?.deviceName}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>资产厂商</Text>
    //         <Text>{info?.manufacturer}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>资产型号</Text>
    //         <Text>{info?.deviceName}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>资产IP</Text>
    //         <Text>{info?.ip}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>资产序列号</Text>
    //         <Text>{info?.serialNum}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>资产U数</Text>
    //         <Text>{info?.deviceUNumber}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>资产重量(KG)</Text>
    //         <Text>{info?.deviceWeight}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>资产额定功率(W)</Text>
    //         <Text>{info?.deviceRatedPower}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>资产责任人</Text>
    //         <Text>{info?.restfulName}</Text>
    //       </View>
    //     </View>

    //     <View style={styles.row2}>
    //       <Text style={styles.title}>资产状态信息</Text>
    //       <View style={styles.row}>
    //         <Text>资产状态</Text>
    //         <Text>{
    //           [{
    //             label: '已接收',
    //             value: 'receive'
    //           }, {
    //             label: '已入库',
    //             value: 'reserve'
    //           }, {
    //             label: '已上架',
    //             value: 'onShelf'
    //           }, {
    //             label: '已下架',
    //             value: 'offShelf'
    //           }, {
    //             label: '已迁出',
    //             value: 'emigrate'
    //           }].find(item => item.value === info?.assetStatus)?.label
    //         }</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>纳管状态</Text>
    //         <Text>{
    //           info?.incorporateManagementStatus == 1 ? '已纳管' : '未纳管'
    //         }</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>业务状态</Text>
    //         <Text>{
    //           info?.bussinessStatus == 1 ? '已上线' : '未上线'
    //         }</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>维保信息</Text>
    //         <Text>{
    //           info?.maintenanceStatus == 1 ? '已填写' : '未填写'
    //         }</Text>
    //       </View>
    //     </View>

    //     <View style={styles.row3}>
    //       <Text style={styles.title}>资产位置信息</Text>
    //       <View style={styles.row}>
    //         <Text>所在数据中心</Text>
    //         <Text>{info?.joinDataCenter}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>所在机房</Text>
    //         <Text>{info?.joinDataCenter?.split('-')[0]}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>所在机柜</Text>
    //         <Text>{info?.joinDataCenter?.split('-')[1]}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>开始U位</Text>
    //         <Text>{info?.startU}</Text>
    //       </View>
    //       <View style={styles.row}>
    //         <Text>结束U位</Text>
    //         <Text>{info?.endU}</Text>
    //       </View>
    //     </View>
    //     <View><Text>更多资产信息，请登录web版本查看</Text></View>
    //   </View>
    // </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    // flex: 1
  },
  title: {
    color: '#969696',
    margin: 5
  },
  row: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 5,
    backgroundColor: 'white'
  },
  row1: {
    //  flex: 1,
    borderBottomWidth: 2,
    borderBottomColor: '#F0F8FF'
  },
  row2: {
    // flex: 1,
    borderBottomWidth: 2,
    borderBottomColor: '#F0F8FF'
  },
  row3: {
    // flex: 1,
    borderBottomWidth: 2,
    borderBottomColor: '#F0F8FF'
  },
  style_image: {
    height: 50,
    width: 50,
    // alignSelf: 'center',
    margin: 5
  },
})