import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Necharts from './components/necharts'

import { getFetch } from '../../../../utils'


export default () => {
  const [info, setInfo] = useState({})
  const [naguantotal, setnaguantotal] = useState(0)
  const { asset, countDateCeter, warning } = info
  console.log('info', info)
  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch('/statisticalReport/statisticalHeader')
      setInfo(res)
    }
    getApi()
  }, [])

  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch('/statisticalReport/countServerHealth')
      console.log('res', res)
      setnaguantotal(res)
    }
    getApi()
  }, [])

  return (
    <ScrollView style={{ flex: 1 }}>
      <View style={[styles.container]}>
        <View style={styles.row1}>
          <Necharts data={naguantotal?.data} />
        </View>

        <View>
          <View style={styles.title}>
            <Text>实时状况</Text>
          </View>
          <View style={styles.row2}>
            <View style={styles.item2} key={1}>
              <Icon name="home" size={25} color={'red'} />
              <Text>
                资产总数
              </Text>
              <Text>
                {asset?.total}个
              </Text>
            </View>
            <View style={styles.item2} key={1}>
              <Icon name="home" size={25} color={'red'} />
              <Text>
                设备纳管
              </Text>
              <Text>
                {naguantotal?.total}个
              </Text>
            </View>
            <View style={styles.item2} key={1}>
              <Icon name="home" size={25} color={'red'} />
              <Text>
                告警总数
              </Text>
              <Text>
                {warning?.total}个
              </Text>
            </View>
            <View style={styles.item2} key={1}>
              <Icon name="home" size={25} color={'red'} />
              <Text>
                数据中心
              </Text>
              <Text>
                {countDateCeter?.datacenter}个
              </Text>
            </View>
            <View style={styles.item2} key={1}>
              <Icon name="home" size={25} color={'red'} />
              <Text>
                机房数量
              </Text>
              <Text>
                {countDateCeter?.machineroom}个
              </Text>
            </View>
            <View style={styles.item2} key={1}>
              <Icon name="home" size={25} color={'red'} />
              <Text>
                机柜数量
              </Text>
              <Text>
                {countDateCeter?.cabinet}个
              </Text>
            </View>
          </View>
        </View>

        <View>
          <View style={styles.title}>
            <Text>数据中心</Text>
          </View>
          <View style={styles.row3}>
            {[1, 2].map(item =>
              <View style={styles.item3} key={item}>
                <Text>
                  数据中心
                </Text>
                <View style={styles.item3text}>
                  <Text>
                    正常：12
                  </Text>
                  <Text>
                    异常：1
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>
      </View >
    </ScrollView>

  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "oldlace",
  },
  title: {
    flexDirection: "row",
    paddingLeft: 15,
  },
  row1: {
    flexDirection: "row",
    justifyContent: 'center',
  },
  row2: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: 'space-around',
    padding: 10,
  },
  item2: {
    width: '30%',
    height: 70,
    margin: 5,
    backgroundColor: "white",
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5
  },
  row3: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: 'space-around',
    padding: 10,
  },
  item3: {
    width: '47%',
    height: 70,
    margin: 5,
    backgroundColor: "white",
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5
  },
  item3text: {
    flexDirection: "row",
    padding: 5
  }
});

