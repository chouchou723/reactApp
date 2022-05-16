import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  BackHandler,
  Alert,
  StatusBar,
  Dimensions
} from 'react-native';
import { Avatar, Chip } from 'react-native-elements';
import { useHeaderHeight } from '@react-navigation/elements';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import LinearGradient from 'react-native-linear-gradient';
import { Text, Badge } from 'react-native-elements'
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
import colors from '../../../config/colors';

const windowWidth = Dimensions.get('window').width;
import { hdp, wdp } from '../../../../size';

const RenderItem = ({ index, item, total, colorList }) => {
  console.log('item', item)

  const leftSty = {
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
  }
  const rightSty = {
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
  }

  let curSty = {}
  if (index === 0) {
    curSty = leftSty
  } else if (index === 4) {
    curSty = rightSty
  }
  return (
    <View style={[styles.yy, {
      width: '19%',
      backgroundColor: 'white',
      alignItems: 'center',
      justifyContent: 'center',
      height: hdp(65),
      ...curSty
    }]}>
      <View>
        <View style={{
          flexDirection: "row",
          justifyContent: 'center',
          alignItems: 'center',

        }}>
          <View style={{
            width: wdp(10),
            height: wdp(10),
            backgroundColor: colorList[index],
            marginRight: wdp(5),
            borderRadius: 2

          }}></View>
          <Text>{(item?.value / total) * 100}%</Text>
        </View>
        <Text style={{ textAlign: 'center' }}>{item?.name}</Text>
      </View>
    </View>
  )
}

export default ({ navigation }) => {
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();

  const [info, setInfo] = useState({})
  const [naguantotal, setnaguantotal] = useState(0)
  const { asset, countDateCeter, warning } = info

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


  // console.log('indextabBarHeight', tabBarHeight)
  // console.log('indexheaderHeight', headerHeight, StatusBar.currentHeight)

  const sources = [
    { title: '资产总数', source: img1, total: asset?.total },
    { title: '设备纳管', source: img3, total: naguantotal?.total },
    { title: '告警总数', source: img6, total: warning?.total },
    { title: '数据中心', source: img4, total: countDateCeter?.datacenter },
    { title: '机房数量', source: img5, total: countDateCeter?.machineroom },
    { title: '机柜数量', source: img2, total: countDateCeter?.cabinet },
  ]

  const dataCenters = [
    { title: '上海数据中心', source: sjzx, key: 1 },
    { title: '北京数据中心', source: sjzx, key: 2 },
    { title: '江苏数据中心', source: sjzx, key: 3 },
  ]
  const { data = [] } = naguantotal

  const total = data.reduce((x, y) => {
    x = x + y.value
    return x
  }, 0)

  const arrPre = data.map(item => (item.value / total) * 100)
  const colorList = [
    "#4169E1",
    "#e7ba21",
    "#FFD700",
    "#e9636a",
    "#808080"
  ]
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg1 }}
      showsVerticalScrollIndicator={false}
    >

      <View style={[styles.container]}>

        <Necharts arrPre={arrPre} colorList={colorList} />

        <View style={{
          flexDirection: "row",
          justifyContent: 'space-around',
          alignSelf: 'center',
          width: '90%',
        }}>
          {data.map((item, index) =>
            <RenderItem key={index} index={index} item={item} total={total} colorList={colorList} />
          )}
        </View>

        <DividerCom title="实时状况" />

        <View style={styles.row2}>
          {sources.map(({ title, source, total }, index) =>
            <View style={[styles.item2, styles.yy]} key={index}>

              <View style={{
                backgroundColor: colors.grey4,
                width: wdp(50),
                height: wdp(50),
                // backgroundColor: 'white',
                borderRadius: 25,
                justifyContent: 'center',
                alignItems: 'center',
                position: 'absolute',
                top: -hdp(10),
              }}>
                <Image
                  style={styles.imgSty}
                  source={source}
                />
              </View>

              <View style={{ alignItems: 'center', marginTop: hdp(20) }}>
                <Text style={{ marginTop: hdp(20) }}>
                  {title}
                </Text>
                <Badge
                  value={total + '个'}
                  status="primary"
                  badgeStyle={{ width: wdp(50) }}
                  containerStyle={{ marginTop: hdp(5), }}
                />
                {/* <Text style={{ marginTop: wdp(5) }}>{total}个</Text> */}
              </View>
            </View>
          )}
        </View>

        <View>
          <DividerCom title="数据中心" />
          <View style={styles.row3}>
            {dataCenters.map(({ title, key }) =>

              <View style={[styles.item3, styles.yy]} key={key}>

                <View style={{
                  backgroundColor: colors.grey4,
                  width: wdp(50),
                  height: wdp(50),
                  // backgroundColor: 'white',
                  borderRadius: 25,
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'absolute',
                  top: -hdp(10),
                }}>
                  <Image
                    style={styles.imgSty1}
                    source={sjzx}
                  />
                </View>

                <View style={{ alignItems: 'center', marginTop: hdp(20) }}>
                  <Text style={{ marginTop: hdp(20) }}>
                    {title}
                  </Text>
                  <Text style={{ marginTop: hdp(5) }}>
                    <Badge status="primary" value={'正常12'} badgeStyle={{ width: wdp(50) }} />
                  </Text>
                  <Text style={{ marginTop: hdp(5) }}>
                    <Badge status="error" value={'异常2'} badgeStyle={{ width: wdp(50) }} />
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
    backgroundColor: colors.bg1,
    // paddingBottom: pTx(2)
  },
  row1: {
    flexDirection: "row",
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'oldlace',
    height: hdp(300)
  },
  row2: {
    width: '90%',
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: 'space-around',
    marginBottom: -hdp(20),
    alignSelf: 'center'
  },
  item2: {
    marginBottom: hdp(20),
    width: windowWidth / 3.5,
    height: hdp(100),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
  },
  row3: {
    width: '90%',
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: 'space-around',
    marginBottom: -hdp(5),
    alignSelf: 'center',
  },

  item3: {
    marginBottom: hdp(20),
    width: windowWidth / 3.5,
    height: hdp(120),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,

  },
  imgSty: {
    width: wdp(30),
    height: wdp(30)
  },
  imgSty1: {
    width: wdp(50),
    height: wdp(50)
  },
  yy: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  linearGradient: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 200,
    height: 50,
    paddingLeft: 15,
    paddingRight: 15,
    borderRadius: 5
  },
  buttonText: {
    fontSize: 18,
    fontFamily: 'Gill Sans',
    textAlign: 'center',
    margin: 10,
    color: '#ffffff',
    backgroundColor: 'transparent',
  },
});

