import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  BackHandler,
  Alert,
  Dimensions,
  Animated,
  RefreshControl
} from 'react-native';
import { Image } from 'react-native-elements';
// import { useHeaderHeight } from '@react-navigation/elements';
// import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import LinearGradient from 'react-native-linear-gradient';
import { Text, Badge } from 'react-native-elements'
import Necharts from './components/necharts'
import DividerCom from '../../../components/DividerCom'
import { getFetch } from '../../../../utils'
import img1 from './imgs/1.png'
import img2 from './imgs/2.png'
import img3 from './imgs/3.png'
import img4 from './imgs/4.png'
import img5 from './imgs/5.png'
import img6 from './imgs/6.png'
import sjzx from './imgs/7.png'
import colors from '../../../config/colors';

import WaterMarkView from '../../../components/WaterMarkView'
const windowWidth = Dimensions.get('window').width;
import { getHeightDp, getWidthDp } from '../../../../size';
import { useFocusEffect } from '@react-navigation/native';


const RenderItem = ({ index, item, total, colorList }) => {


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
    <LinearGradient
      colors={['#F0FFFF', '#fff', '#fff']}
      // locations={[0.1, 0.25, 1]}
      style={[
        // styles.yy
        , {
          width: windowWidth * 0.9 * 0.2,
          backgroundColor: 'white',
          alignItems: 'center',
          justifyContent: 'center',
          height: getHeightDp(100),
          ...curSty
        }]}>
      <View

      >
        <View style={{
          flexDirection: "row",
          justifyContent: 'center',
          alignItems: 'center',

        }}>
          <View style={{
            width: getWidthDp(20),
            height: getWidthDp(20),
            backgroundColor: colorList[index][1],
            marginRight: getWidthDp(5),
            borderRadius: 2,
          }}></View>
          <Text>{item?.value}</Text>
        </View>
        <Text style={{ textAlign: 'center' }}>{item?.name}</Text>
      </View>
    </LinearGradient>
  )
}

export default ({ navigation }) => {

  // const headerHeight = useHeaderHeight();
  // const tabBarHeight = useBottomTabBarHeight();
  const [isrefresh, setIsrefresh] = useState(false)
  const [info, setInfo] = useState({})
  const [naguantotal, setnaguantotal] = useState(0)

  const { asset, countDateCeter, warning } = info


  let anim = new Animated.Value(1)
  const scrollY = useRef(new Animated.Value(0)).current;
  const opt = scrollY.interpolate({
    inputRange: [0, 30, 50, 80, 100],
    outputRange: [
      'rgba(232, 239, 253, 0.5)',
      'rgba(232, 239, 253, 0.8)',
      'rgba(232, 239, 253, 1)',
      'rgba(255, 255, 255,0.8)',
      'rgba(255, 255, 255,1)'
    ],
  });

  React.useLayoutEffect(() => {

    navigation.setOptions({
      headerStyle: {
        backgroundColor: opt,
        borderBottomWidth: 0,
        elevation: 0,
      }
    });
  }, [opt]);

  useFocusEffect(
    React.useCallback(() => {
      const backAction = () => {
        Alert.alert("提示", "确定要退出？", [
          {
            text: "取消",
            onPress: () => null,
            style: "cancel"
          },
          {
            text: "确定", onPress: () => {
              BackHandler.exitApp()
            }
          }
        ]);
        return true;
      };
      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );
      return () => backHandler.remove();
    }, [])
  );

  const getApi = async () => {
    const res1 = await getFetch('/statisticalReport/statisticalHeader', navigation)
    setInfo(res1)
    const res2 = await getFetch('/statisticalReport/countServerHealth', navigation)
    setnaguantotal(res2)
    setIsrefresh(false)
  }

  useEffect(() => {
    getApi()
  }, [])

  const runOnPress = () => {
    Animated.spring(anim, {
      toValue: 0,
      velocity: 7,
      tension: -20,
      friction: 3,
      useNativeDriver: false
    }).start(({ finished }) => {
      /* 动画完成的回调函数 */

    });;
  }

  useFocusEffect(
    useCallback(() => {
      runOnPress()
    })
  )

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
  // 0: {name: '健康', value: 1}
  // 1: {name: '轻微', value: 0}
  // 2: {name: '警告', value: 0}
  // 3: {name: '严重', value: 1}
  // 4: {name: '未知', value: 0}
  const colorList = [
    ['#2980B9', '#6DD5FA'],
    ['#ffc801', '#e6cc6c'],
    ['#ff6106', '#ff955e'],
    ['#e43a15', '#e65245'],
    ["#808080", "#808080"]
  ]

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: colors.bg1,
      }}
      showsVerticalScrollIndicator={false}
      onScroll={Animated.event([
        {
          nativeEvent: {
            contentOffset: {
              y: scrollY
            }
          },
        }
      ], { useNativeDriver: false })}
      refreshControl={
        <RefreshControl
          title="正在加载中……"
          color="#ccc"
          refreshing={isrefresh}
          onRefresh={() => {
            getApi()
          }}
        />
      }
    >
      <WaterMarkView>
        <View style={[styles.container]}>

          <Necharts
            arrPre={arrPre}
            colorList={colorList}
            total={total}
          />

          <View style={[styles.yy,
          {
            flexDirection: "row",
            justifyContent: 'space-around',
            alignSelf: 'center',
            width: windowWidth * 0.9,
            backgroundColor: colors.grey5,
            borderRadius: 15,
          }]}>


            {data.map((item, index) => {
              const len = {
                0: -300,
                1: -150,
                2: 0,
                3: 150,
                4: 300
              }

              return <Animated.View
                key={index}
                style={[{
                  transform: [
                    {
                      scale: anim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 2],
                      })
                    },
                    {
                      translateX: anim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, len[index]],
                      })
                    },
                    {
                      rotateZ: anim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [
                          '0deg', '180deg'
                        ],
                      })
                    },
                    {
                      rotateY: anim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [
                          '0deg', '720deg'
                        ],
                      })
                    },
                  ]
                }
                ]}>
                <RenderItem key={index} index={index} item={item} total={total} colorList={colorList} />
              </Animated.View>
            }

            )}
          </View>

          <DividerCom title="实时状况" />

          <View style={styles.row2}>
            {sources.map(({ title, source, total }, index) =>

              <LinearGradient
                key={index}
                colors={['#F5FFFA', '#fff', '#fff']}
                // locations={[0.1, 0.38, 1]}
                style={[styles.yy, {
                  paddingTop: '2%',
                  paddingBottom: '2%',
                  marginBottom: '4%',
                  width: "48%",
                  height: getHeightDp(150),
                  backgroundColor: 'white',
                  flexDirection: 'column',
                  justifyContent: 'space-evenly',
                  borderRadius: 10
                }]}>
                <Text h3 style={{ marginLeft: "10%" }}>{total}</Text>
                <View style={{
                  width: '80%',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  alignSelf: 'center',
                }}>
                  <Text style={{ color: colors.grey2 }}>{title}</Text>
                  <Image
                    style={index < 3 ? [styles.imgSty] : [styles.imgStySmall]}
                    source={source}
                  />
                </View>
              </LinearGradient>
            )}
          </View>


          <DividerCom title="数据中心" />
          <View style={[styles.row3]}>
            {dataCenters.map(({ title, key }) =>

              <LinearGradient
                colors={['#F0FFFF', '#fff', '#fff']}
                style={[styles.item3, styles.yy]}
                key={key}
              >

                <View style={{
                  // backgroundColor: colors.grey4,
                  elevation: 5,
                  width: getWidthDp(80),
                  height: getWidthDp(80),
                  backgroundColor: 'white',
                  borderRadius: 25,
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'absolute',
                  top: -getHeightDp(30),
                }}>
                  <Image
                    style={styles.imgSty1}
                    source={sjzx}
                  />
                </View>

                <View style={{ alignItems: 'center', marginTop: getHeightDp(20), width: '100%' }}>
                  <Text style={{ marginTop: getHeightDp(10) }}>
                    {title}
                  </Text>

                  <Text style={{ marginTop: getHeightDp(10) }}>
                    <Badge status="primary" value={'正常12'} badgeStyle={{ width: getWidthDp(150) }} />
                  </Text>
                  <Text style={{ marginTop: getHeightDp(10) }}>
                    <Badge status="error" value={'异常2'} badgeStyle={{ width: getWidthDp(150) }} />
                  </Text>
                </View>

              </LinearGradient>

            )}
          </View>

        </View>
      </WaterMarkView>


    </ScrollView >
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bg1,
  },
  row1: {
    flexDirection: "row",
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'oldlace',
    height: getHeightDp(300)
  },
  row2: {
    width: '90%',
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: 'space-between',
    alignSelf: 'center',
    marginBottom: -getHeightDp(20),
  },
  row3: {
    width: '90%',
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: getHeightDp(20),
    alignSelf: 'center',
  },

  item3: {
    marginBottom: getHeightDp(20),
    width: "31%",
    height: getHeightDp(200),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,

  },
  imgSty: {
    width: getWidthDp(50),
    height: getWidthDp(50)
  },
  imgStySmall: {
    width: getWidthDp(35),
    height: getWidthDp(35)
  },
  imgSty1: {
    width: getWidthDp(80),
    height: getWidthDp(80)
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
  }
});

