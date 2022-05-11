import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  BackHandler,
  Alert
} from 'react-native';
import { Text, Badge, Button } from 'react-native-elements'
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
import sjzx from './imgs/7.png'
import AsyncStorage from '@react-native-community/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default ({ navigation }) => {
  const [info, setInfo] = useState({})
  const [naguantotal, setnaguantotal] = useState(0)
  const { asset, countDateCeter, warning } = info

  // useFocusEffect(async () => {
  //   const userNamev = await AsyncStorage.getItem('userName')
  //   const passwordv = await AsyncStorage.getItem('password')
  //   const ipValuev = await AsyncStorage.getItem('ipValue')
  //   const portValuev = await AsyncStorage.getItem('portValue')
  //   const selectedHttpv = await AsyncStorage.getItem('selectedHttp')
  //   const tokenv = await AsyncStorage.getItem('token')
  //   if ([tokenv, userNamev, passwordv, ipValuev, portValuev, selectedHttpv].some(it => !it)) {
  //     navigation.replace('Login')
  //   }
  //   return () => { }
  // }, [])

  useEffect(() => {
    const backAction = () => {
      Alert.alert("提示", "确定要退出？", [
        {
          text: "取消",
          onPress: () => null,
          style: "cancel"
        },
        { text: "确定", onPress: () => BackHandler.exitApp() }
      ]);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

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
      setnaguantotal(res)
    }
    getApi()
  }, [])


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
    { title: '江苏数据中心', source: sjzx },
  ]

  return (
    <ScrollView
      style={{ flex: 1, color: 'black' }}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.container]}>
        <DividerCom title="设备状态" />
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
                <View>
                  <Text>
                    {title}
                  </Text>
                  <Text>{total}个</Text>
                </View>
              </View>
            )}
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
                  height: pTx(50),
                  justifyContent: 'space-between'
                }}>
                  <Text>
                    {title}
                  </Text>
                  <Text>
                    <Badge status="success" />正常12
                  </Text>
                  <Text>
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
    paddingBottom: pTx(2)
  },
  row1: {
    flexDirection: "row",
    justifyContent: 'center',
    backgroundColor: 'oldlace',
  },
  row2: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: 'space-around',
    marginBottom: '-5%'
  },
  item2: {
    marginBottom: '5%',
    width: "30%",
    alignItems: 'center'
  },
  row3: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: pTx(5),
    justifyContent: 'space-around',
  },
  item3: {
    width: '30%',
    height: pTx(110),
    justifyContent: 'space-between',
    alignItems: 'center',
    // flexDirection: "row",
  },
  imgSty: {
    width: pTx(30),
    height: pTx(30)
  },
  imgSty1: {
    width: pTx(50),
    height: pTx(50)
  }
});

