import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text } from 'react-native-elements'
import Icon from 'react-native-vector-icons/Ionicons';
import Necharts from './components/necharts'
import { pTx } from '../../../../size';
import { getFetch } from '../../../../utils'
import img1 from './imgs/1.png'
import img2 from './imgs/2.png'
import img3 from './imgs/3.png'
import img4 from './imgs/4.png'
import img5 from './imgs/5.png'
import img6 from './imgs/6.png'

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
          <View style={styles.title}>
            <Text h4>实时状况</Text>
          </View>
          <View style={styles.row2}>
            <View style={styles.item2} key={1}>
              <Image
                style={styles.imgSty}
                source={img1}
              />
              <Text>
                资产总数
              </Text>
              <Text>
                {asset?.total}个
              </Text>
            </View>
            <View style={styles.item2} key={2}>
              <Image
                style={styles.imgSty}
                source={img3}
              />
              <Text>
                设备纳管
              </Text>
              <Text>
                {naguantotal?.total}个
              </Text>
            </View>
            <View style={styles.item2} key={3}>
              <Image
                style={styles.imgSty}
                source={img6}
              />
              <Text>
                告警总数
              </Text>
              <Text>
                {warning?.total}个
              </Text>
            </View>
            <View style={styles.item2} key={4}>
              <Image
                style={styles.imgSty}
                source={img4}
              />
              <Text>
                数据中心
              </Text>
              <Text>
                {countDateCeter?.datacenter}个
              </Text>
            </View>
            <View style={styles.item2} key={5}>
              <Image
                style={styles.imgSty}
                source={img5}
              />
              <Text>
                机房数量
              </Text>
              <Text>
                {countDateCeter?.machineroom}个
              </Text>
            </View>
            <View style={styles.item2} key={6}>
              <Image
                style={styles.imgSty}
                source={img2}
              />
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
            <Text h4>数据中心</Text>
          </View>
          <View style={styles.row3}>
            {[{ name: '上海数据中心' }, { name: '北京数据中心' }].map(item =>
              <View style={styles.item3} key={item.name}>
                <Text>
                  {item.name}
                </Text>
                <View style={styles.item3text}>
                  <Text style={{
                    color: 'white',
                    backgroundColor: 'green',
                    opacity: 0.9,
                    padding: pTx(8),
                    borderRadius: pTx(25),
                    fontSize: pTx(10),
                    //margin: pTx(2),
                  }}>
                    正常：12
                  </Text>
                  <Text style={{
                    color: 'white',
                    backgroundColor: 'red',
                    padding: pTx(8),
                    opacity: 0.9,
                    borderRadius: pTx(25),
                    fontSize: pTx(10),
                    //margin: pTx(2),
                  }}>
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
    // backgroundColor: "oldlace",
  },
  title: {
    flexDirection: "row",
    paddingLeft: pTx(15),
    fontWeight: 'bold',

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
    padding: pTx(10),
  },
  item2: {
    width: '30%',
    height: pTx(90),
    margin: pTx(5),
    backgroundColor: "white",
    justifyContent: 'center',
    alignItems: 'center',
    padding: pTx(15),
    borderRadius: pTx(15)
  },
  row3: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: 'space-around',
    padding: pTx(5),
  },
  item3: {
    width: '47%',
    height: pTx(80),
    margin: pTx(5),
    backgroundColor: "white",
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: pTx(15),
    padding: pTx(15)
  },
  item3text: {
    flexDirection: "row",
    justifyContent: 'space-between',
    padding: pTx(5),
    width: '100%'
  },
  imgSty: {
    width: pTx(25),
    height: pTx(25)
  }
});

