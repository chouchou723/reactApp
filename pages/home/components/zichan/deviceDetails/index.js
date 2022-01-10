import React, { useEffect, useState } from 'react';
import { Button, TextInput, View, Image, StyleSheet, TouchableHighlight, Alert, Modal, ScrollView } from 'react-native';
import { getFetch } from '../../../../../utils'
import { Text } from 'react-native-elements';

export default (props) => {
  const { route, navigation } = props
  console.log('props', props)
  const id = route.params.id
  ///assetManagement/queryAssetsByCondition?guid=1ec5affe-b8af-4627-9bdb-421d2de7aa5b
  const [info, setInfo] = useState({})
  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch(`/assetManagement/queryAssetsByCondition?guid=${id}`, navigation)
      console.log('details', res)
      setInfo(res.data[0])
    }
    getApi()
  }, [])

  const [loaction1 = '', loaction2 = '', loaction3 = ''] = (info?.joinDataCenter || '')?.split('-')

  return (
    <ScrollView style={{ flex: 1, color: 'black' }}>
      <View style={styles.container}>
        <View style={styles.row1}>
          <Text style={styles.title}>基本信息</Text>
          <View style={styles.row}>
            <Text>资产名称</Text>
            <Text>{info?.deviceName}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产厂商</Text>
            <Text>{info?.manufacturer}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产型号</Text>
            <Text>{info?.productName}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产IP</Text>
            <Text>{info?.ip}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产序列号</Text>
            <Text>{info?.serialNum}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产U位</Text>
            <Text>{info?.serialNum}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产重量(KG)</Text>
            <Text>{info?.serialNum}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产额定功率(W)</Text>
            <Text>{info?.serialNum}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产责任人</Text>
            <Text>{info?.serialNum}</Text>
          </View>
        </View>

        <View style={styles.row2}>
          <Text style={styles.title}>资产状态信息</Text>
          <View style={styles.row}>
            <Text>资产状态</Text>
            <Text>{loaction1}</Text>
          </View>
          <View style={styles.row}>
            <Text>纳管状态</Text>
            <Text>{loaction2}</Text>
          </View>
          <View style={styles.row}>
            <Text>业务状态</Text>
            <Text>{loaction3}</Text>
          </View>
          <View style={styles.row}>
            <Text>维保信息</Text>
            <Text>{`${info?.startU}~${info?.endU}`}</Text>
          </View>
        </View>

        <View style={styles.row3}>
          <Text style={styles.title}>资产位置信息</Text>
          <View style={styles.row}>
            <Text>所在数据中心</Text>
            <Text>{`${info?.startU}~${info?.endU}`}</Text>
          </View>
          <View style={styles.row}>
            <Text>所在机房</Text>
            <Text>{`${info?.startU}~${info?.endU}`}</Text>
          </View>
          <View style={styles.row}>
            <Text>所在机柜</Text>
            <Text>{`${info?.startU}~${info?.endU}`}</Text>
          </View>
          <View style={styles.row}>
            <Text>所在U位</Text>
            <Text>{`${info?.startU}~${info?.endU}`}</Text>
          </View>
        </View>
        <View><Text>更多资产信息，请登录web版本查看</Text></View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    // flex: 1
  },
  title: {
    color: 'blue',
    margin: 5
  },
  row: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    margin: 5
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