import React, { useEffect, useState } from 'react';
import { Button, TextInput, View, Image, StyleSheet, TouchableHighlight, Alert, Modal, ScrollView } from 'react-native';
import { getFetch } from '../../../../../utils'
import { Text } from 'react-native-elements';
import colors from '../../../../config/colors';
import { getHeightDp, getWidthDp } from '../../../../../size';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
const Tab = createMaterialTopTabNavigator();
const d = require('../../../../../imgs/d.png');
const d1 = require('../../../../../imgs/d1.png');
const d2 = require('../../../../../imgs/d2.png');
const d3 = require('../../../../../imgs/d3.png');
const d4 = require('../../../../../imgs/d4.png');
const d5 = require('../../../../../imgs/d5.png');
const d6 = require('../../../../../imgs/d6.png');
const d7 = require('../../../../../imgs/d7.png');
const d8 = require('../../../../../imgs/d8.png');
const d9 = require('../../../../../imgs/d9.png');
const d10 = require('../../../../../imgs/d10.png');
const d11 = require('../../../../../imgs/d11.png');
const d12 = require('../../../../../imgs/d12.png');
const d13 = require('../../../../../imgs/d13.png');

const cunchu = [
  { name: '机柜', img: d },
  { name: '控制器', img: d1 },
  { name: '存储', img: d2 },
  { name: '电源', img: d3 },
  { name: 'BBU', img: d4 },
  { name: '风扇', img: d5 },
  { name: '接口模块', img: d6 },
  { name: '端口', img: d7 },
  { name: '文件系统', img: d8 },
]

const fuwuqi = [
  { name: '处理器', img: d13 },
  { name: '内存', img: d10 },
  { name: '存储', img: d2 },
  { name: '网络', img: d9 },
  { name: '电源', img: d3 },
  { name: '风扇', img: d5 },
  { name: 'pCle', img: d11 },
  { name: '其他', img: d12 },
]

export default (props) => {
  const { route, navigation } = props
  const id = route.params.id
  ///assetManagement/queryAssetsByCondition?guid=1ec5affe-b8af-4627-9bdb-421d2de7aa5b
  const [info, setInfo] = useState({})
  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch(`/assetManagement/queryAssetsByCondition?guid=${id}`, navigation)
      setInfo(res.data[0])
    }
    getApi()
  }, [])

  const [loaction1 = '', loaction2 = '', loaction3 = ''] = (info?.joinDataCenter || '')?.split('-')

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{ flex: 1, color: 'black', backgroundColor: 'white' }}>
      <View style={styles.container}>
        <View style={styles.row1}>
          <Text style={styles.title}>设备信息</Text>
          <View style={styles.row}>
            <Text style={styles.name}>设备名称</Text>
            <Text>{info?.deviceName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.name}>设备厂商</Text>
            <Text>{info?.manufacturer}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.name}>设备型号</Text>
            <Text>{info?.productName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.name}>设备IP</Text>
            <Text>{info?.ip}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.name}>设备序列号</Text>
            <Text>{info?.serialNum}</Text>
          </View>
        </View>

        <View style={styles.row2}>
          <Text style={styles.title}>位置信息</Text>
          <View style={styles.row}>
            <Text style={styles.name}>所在数据中心</Text>
            <Text>{loaction1}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.name}>所在机房</Text>
            <Text>{loaction2}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.name}>所在机柜</Text>
            <Text>{loaction3}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.name}>所在U位</Text>
            <Text>{`${info?.startU}~${info?.endU}`}</Text>
          </View>
        </View>

        <View style={styles.row3}>
          <Text style={styles.title}>监控信息</Text>
          {false ? <>
            <View style={styles.row}>
              <Text>设备信息</Text>
            </View>
          </> :
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              flexWrap: 'wrap',
              backgroundColor: 'white'
            }}>
              {fuwuqi.map(item =>
                <View style={{ margin: getHeightDp(5), alignItems: 'center', justifyContent: 'center' }}>
                  <Image source={item.img} style={styles.style_image} />
                  <Text>{item.name}</Text>
                </View>
              )}
            </View>}
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    // flex: 1
  },
  title: {
    color: colors.grey1,
    margin: getWidthDp(5),
  },
  row: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: getWidthDp(5),
    backgroundColor: 'white'
  },
  row1: {
    //  flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: colors.grey5
  },
  row2: {
    // flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: colors.grey5
  },
  row3: {
    // flex: 1,
    // borderBottomWidth: 1,
    // borderBottomColor: colors.grey5
  },
  style_image: {
    height: getWidthDp(50),
    width: getWidthDp(50),
    // alignSelf: 'center',
    margin: getWidthDp(5)
  },
  name: {
    color: colors.grey1
  }
})