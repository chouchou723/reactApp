import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text, Badge } from 'react-native-elements'
import Icon from 'react-native-vector-icons/Ionicons';
import Necharts from './components/necharts'
import DividerCom from '../../../components/DividerCom'
import { pTx } from '../../../../size';
import { getFetch } from '../../../../utils'
import img1 from './imgs/1.png'
import img2 from './imgs/2.png'
import img3 from './imgs/3.png'
import img4 from './imgs/4.png'
import img5 from './imgs/5.png'
import img6 from './imgs/6.png'
import sjzx from './imgs/数据中心.png'

export default ({ navigation }) => {
  const [info, setInfo] = useState({})
  const [naguantotal, setnaguantotal] = useState(0)
  const { asset, countDateCeter, warning } = info
  console.log('info', info)
  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch('/statisticalReport/statisticalHeader', navigation)
      setInfo(res)
    }
    getApi()
  }, [])

  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch('/statisticalReport/countServerHealth', navigation)
      console.log('res', res)
      setnaguantotal(res)
    }
    getApi()
  }, [])

  const gopeople = () => {
    console.log('gopeople')
    navigation.navigate('settings')
  }

  const sources = [
    { title: '资产总数', source: img1, total: asset?.total },
    { title: '设备纳管', source: img3, total: naguantotal?.total },
    { title: '告警总数', source: img6, total: warning?.total },
    { title: '数据中心', source: img4, total: countDateCeter?.datacenter },
    { title: '机房数量', source: img5, total: countDateCeter?.machineroom },
    { title: '机柜数量', source: img2, total: countDateCeter?.cabinet },
  ]

  const dataCenters = [
    { title: '上海数据中心', source: sjzx },
    { title: '北京数据中心', source: sjzx },
  ]

  return (
    <ScrollView style={{ flex: 1, color: 'black' }}>
      <View style={[styles.container]}>

        <View style={{ zIndex: 999, position: 'absolute', top: 15, right: 15 }}>
          <Icon
            name="person-outline"
            size={18}
            color='black'
            onPress={gopeople}
          />
        </View>

        <View style={styles.row1}>
          <Necharts data={naguantotal?.data} />
        </View>

        <View>
          <DividerCom title="实时状况" />
          <View style={styles.row2}>
            {sources.map(({ title, source, total }) =>
              <View style={styles.item2} key={1}>
                <Image
                  style={styles.imgSty}
                  source={source}
                />
                <Text style={{ fontSize: 10, marginTop: 10 }}>
                  {title}/{total}个
                </Text>
              </View>)}
          </View>
        </View>

        <View>
          <DividerCom title="数据中心" />
          <View style={styles.row3}>
            {dataCenters.map(({ title }) =>
              <View style={styles.item3}>
                <Image
                  style={styles.imgSty1}
                  source={sjzx}
                />
                <View style={{
                  flexDirection: 'column',
                  height: 50,
                  justifyContent: 'space-between'
                }}>
                  <Text style={{ fontSize: 10 }}>
                    {title}
                  </Text>
                  <Text style={{ fontSize: 10 }}>
                    <Badge status="success" />正常12
                  </Text>
                  <Text style={{ fontSize: 10 }}>
                    <Badge status="error" />异常2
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
    // backgroundColor: "oldlace",
  },
  row1: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: 'center',
  },
  row2: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: 'space-around',
    padding: pTx(5),
  },
  item2: {
    // textAlign: "center",
    // alignSelf: "flex-start",
    width: '30%',
    height: pTx(60),
    //margin: pTx(5),
    // backgroundColor: "white",
    justifyContent: 'center',
    alignItems: 'center',
    //padding: pTx(5),
    // borderRadius: pTx(15)
  },
  row3: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: pTx(5),
    justifyContent: 'space-around',
  },
  item3: {
    width: '30%',
    height: pTx(60),
    // backgroundColor: "white",
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: "row",
  },
  imgSty: {
    width: pTx(25),
    height: pTx(25)
  },
  imgSty1: {
    width: pTx(50),
    height: pTx(50)
  }
});

