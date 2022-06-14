
import { Tab, TabView, Text, Badge, ListItem, Button, Icon, Header } from 'react-native-elements';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import colors from '../../../config/colors';
import { getHeightDp, getWidthDp } from '../../../../size';

const Details = ({ info = {} }) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.row1}>

          <Text>昵称</Text>
          <Text>superchouchou</Text>


          <Text style={styles.title}>基本信息</Text>
          <View style={styles.row}>
            <Text>资产名称</Text>
            <Text>{info?.deviceName || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产厂商</Text>
            <Text>{info?.manufacturer || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产型号</Text>
            <Text>{info?.deviceName || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产IP</Text>
            <Text>{info?.ip || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产序列号</Text>
            <Text>{info?.serialNum || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产类型</Text>
            <Text>{info?.joinDeviceType || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产U数</Text>
            <Text>{info?.deviceUNumber || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产重量(KG)</Text>
            <Text>{info?.deviceWeight || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产额定功率(W)</Text>
            <Text>{info?.deviceRatedPower || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产智能标签</Text>
            <Text>{info?.tag || '无'}</Text>
          </View>

          <View style={styles.row}>
            <Text>投入使用日期</Text>
            <Text>{info?.productionDate || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>使用年限</Text>
            <Text>{info?.usefulLife || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>资产描述</Text>
            <Text>{info?.description || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>关联业务</Text>
            <Text>{info?.bussinessChinese || '无'}</Text>
          </View>

          <View style={styles.row}>
            <Text>资产责任人</Text>
            <Text>{info?.restfulName || '无'}</Text>
          </View>
        </View>

        <View style={styles.row2}>
          <Text style={styles.title}>资产状态信息</Text>
          <View style={styles.row}>
            <Text>资产状态</Text>
            <Text>{
              [{
                label: '已接收',
                value: 'receive'
              }, {
                label: '已入库',
                value: 'reserve'
              }, {
                label: '已上架',
                value: 'onShelf'
              }, {
                label: '已下架',
                value: 'offShelf'
              }, {
                label: '已迁出',
                value: 'emigrate'
              }].find(item => item.value === info?.assetStatus)?.label
            }</Text>
          </View>
          <View style={styles.row}>
            <Text>纳管状态</Text>
            <Text>{
              +info?.incorporateManagementStatus == 1 ? '已纳管' : '未纳管'
            }</Text>
          </View>
          <View style={styles.row}>
            <Text>业务状态</Text>
            <Text>{
              +info?.bussinessStatus == 1 ? '已上线' : '未上线'
            }</Text>
          </View>
          <View style={styles.row}>
            <Text>维保信息</Text>
            <Text>{
              +info?.maintenanceStatus == 1 ? '已填写' : '未填写'
            }</Text>
          </View>
          <View style={styles.row}>
            <Text>供电状态</Text>
            <Text>{+info?.powerSupplyStatus === 1 ? '已上电' : '未上电'}</Text>
          </View>
        </View>

        <View style={styles.row3}>
          <Text style={styles.title}>资产位置信息</Text>
          <View style={styles.row}>
            <Text>所在数据中心</Text>
            <Text>{info?.joinDataCenter || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>所在机房</Text>
            <Text>{info?.joinDataCenter?.split('-')[1] || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>所在机柜</Text>
            <Text>{info?.joinDataCenter?.split('-')[2] || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>开始U位</Text>
            <Text>{info?.startU || '无'}</Text>
          </View>
          <View style={styles.row}>
            <Text>结束U位</Text>
            <Text>{info?.endU || '无'}</Text>
          </View>
        </View>
        <View
          style={{ alignSelf: 'center' }}
        >
          <Text>更多资产信息，请登录web版本查看</Text>
        </View>
      </View>
    </ScrollView>
  )
}

export default Details
const styles = StyleSheet.create({
  container: {
    // flex: 1
    backgroundColor: 'white'
  },
  title: {
    color: colors.grey1,
    margin: getHeightDp(5)
  },
  row: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: getHeightDp(5),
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
    height: getWidthDp(50),
    width: getWidthDp(50),
    // alignSelf: 'center',
    margin: getHeightDp(5)
  }
})