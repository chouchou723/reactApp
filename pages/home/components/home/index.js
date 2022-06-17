import React, { useEffect, useState, useRef, useMemo } from 'react';

import {
  View,
  StyleSheet,
  ScrollView,
  BackHandler,
  Alert,
  Dimensions,
  Animated,
  RefreshControl,
  NativeModules
} from 'react-native';
// import { Image, } from 'react-native-elements';
// import { useHeaderHeight } from '@react-navigation/elements';
// import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import LinearGradient from 'react-native-linear-gradient';
import { Image, Text, Badge, Avatar } from 'react-native-elements'
import Necharts from './components/necharts'
import { getFetch, LoadingUtil } from '@utils'
import img1 from './imgs/top1.png'
import img2 from './imgs/top6.png'
import img3 from './imgs/rackicon.png'
import img4 from './imgs/top2.png'
import img5 from './imgs/top3.png'
import img6 from './imgs/6.png'
import sjzx from './imgs/7.png'
// import { BlurView } from "@react-native-community/blur";
// import commonSty from '../../../config/commonSty';
// import HeaderTool from '../../../components/HeaderTool';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-community/async-storage';

import { WaterMarkViewCom, DividerCom } from '@components'
const windowWidth = Dimensions.get('window').width;
import { getFontDp, getHeightDp, getWidthDp } from '@size';
import { useFocusEffect } from '@react-navigation/native';
import { commonSty, colors } from '@config'
import { ConfirmModal } from '@components/Modal'
import { check, PERMISSIONS,request } from 'react-native-permissions';

const RenderItem = ({ index, item, total, colorList }) => {


  const leftSty = {
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
  }
  const rightSty = {
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
  }

  let curSty = {}
  if (index === 0) {
    curSty = leftSty
  } else if (index === 4) {
    curSty = rightSty
  }
  return (
    <LinearGradient
      colors={['#fff', '#cccccc']}
      //   ,'#fff','#fff','#fff','#fff','#fff','#cccccc'
      locations={[0.95, 1]}
      style={[
        // styles.yy
        {
          flex: 1,
          backgroundColor: 'white',
          alignItems: 'center',
          justifyContent: 'center',
          height: getHeightDp(100),
          ...curSty
        }]}>

      <View style={{
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',

      }}>
        <View style={{
          width: getWidthDp(30),
          height: getWidthDp(30),
          backgroundColor: colorList[index + 1][1],
          // marginRight: getWidthDp(5),
          borderRadius: 5,
        }}></View>
        <Text style={{
          fontSize: getFontDp(28),
          marginLeft: getWidthDp(10),
          color: colorList[index + 1][1],
        }}>{item.value > 99999 ? '99999+' : item.value}</Text>
      </View>
      <Text style={{
        textAlign: 'center', color: colorList[index + 1][1],
        fontSize: getFontDp(24)
      }}>{item?.name}</Text>

    </LinearGradient>
  )
}

export default ({ navigation }) => {

  // const headerHeight = useHeaderHeight();
  // const tabBarHeight = useBottomTabBarHeight();
  const scrollViewRef = useRef(null);
  const [isrefresh, setIsrefresh] = useState(false)
//   const [info, setInfo] = useState({})
  const [naguantotal, setnaguantotal] = useState({data:[{name:'健康',value:0},
  {name:'轻微',value:0},
  {name:'警告',value:0},
  {name:'严重',value:0},
  {name:'未知',value:0},]});
  const [dClist,setDClist] = useState([]);
 
  const [userInfo, setUserInfo] = useState({userName:'N/A'})
    const [modalVisable,setModalVisable] = useState(false);
    const [total,setTotal] = useState(0);
    const [healthCnt,setHealthCnt]= useState(0);
    const [arrPre,setArrPre]= useState('');
    const [sources,setSources] = useState([
        { title: '资产总数', source: img1, total: 0 },
        { title: '设备纳管', source: img3, total:0 },
        { title: '告警总数', source: img6, total: 0 },
        { title: '数据中心', source: img4, total: 0 },
        { title: '机房数量', source: img5, total: 0},
        { title: '机柜数量', source: img2, total: 0 },
      ]);
      const colorList = [
        ["transparent", "transparent"],
        ['#60d6b7', '#1fd0a2'],
        ['#ffc801', '#fcd818'],
        ['#ff6106', '#ff5f00'],
        ['#e43a15', '#f10000'],
        ["#cccccc", "#cccccc"],
      ];
    //   const statusColorList=[
    //     '#00D6B90a','#6200EE0a','#FF6F0A0a','#f100000a','#49DB000a','#14C0FF0a',
    //   ]
      const statusColorList=[
        '#0381ff70','#fcd81870','#f1000070','#4ad99170','#ff5f0070','#ffc80070'
      ];
      const statusColorFontList=[
        '#0381ff','#fcd818','#f10000','#4ad991','#ff5f00','#ffc800'
      ];
//   let anim = new Animated.Value(1)
//   const scrollY = useRef(new Animated.Value(0)).current;
//   const opt = scrollY.interpolate({
//     inputRange: [0, 30, 50, 80, 100],
//     outputRange: [
//       'rgba(232, 239, 253, 0.5)',
//       'rgba(232, 239, 253, 0.8)',
//       'rgba(232, 239, 253, 1)',
//       'rgba(255, 255, 255,0.8)',
//       'rgba(255, 255, 255,1)'
//     ],
//   });

//   React.useLayoutEffect(() => {

//     navigation.setOptions({
//       headerStyle: {
//         backgroundColor: opt,
//         borderBottomWidth: 0,
//         elevation: 0,
//       }
//     });
//   }, [opt]);
const checkScan = () => {//检查权限
    request(PERMISSIONS.ANDROID.CAMERA).then((result) => {
        console.log(result);
        if(result!=='granted'){
            setModalVisable(true)
        }else if(result==='granted'){
            navigation.navigate('ScanQRCode', { fromPath: 'home', fromTo: 'zichan_details' })
        }
    })
    // check(PERMISSIONS.ANDROID.CAMERA)
    // .then((result) => {
    //     console.log(result);
    // //  if(result==='granted'){
    // //         navigation.navigate('ScanQRCode', { fromPath: 'home', fromTo: 'zichan_details' })
    // //     }else{
    // //             setModalVisable(true)
    
    // //     }
    //   //   requestCameraPermission();
    // }).catch((error) => {
    //   // …
    // });

  }
  const jumpSystem = () => {//跳转到权限
    NativeModules.OpenSettings.openNetworkSettings((data) => {
      setModalVisable(false)
      console.log('call back data', data);
    });
  }
  // const { userName = '' } = userInfo;

  const getApi = async () => {//手动获取数据
    LoadingUtil.showLoading('数据加载中...');

    const res1 = await getFetch('/statisticalReport/statisticalHeader', navigation)
    // setInfo(res1);

    const res2 = await getFetch('/statisticalReport/countServerHealth', navigation)
    // console.log(res2)
    initChart(res1, res2)
    const res3 = await getFetch('/dataCenter/queryDeviceStatusGroupByDataCenter', navigation)
    // console.log(naguantotal)
    setDClist(res3)
    LoadingUtil.dismissLoading();
    setIsrefresh(false);

    // const arrPre =
  }
  const initChart = (res1, res2) => {//设置上中数据
    const { asset, countDateCeter, warning } = res1;
    setnaguantotal(res2);
    setSources([{ title: '资产总数', source: img1, total: asset?.total || 0 },
    { title: '设备纳管', source: img3, total: res2?.total || 0 },
    { title: '告警总数', source: img6, total: warning?.total || 0 },
    { title: '数据中心', source: img4, total: countDateCeter?.datacenter || 0 },
    { title: '机房数量', source: img5, total: countDateCeter?.machineroom || 0 },
    { title: '机柜数量', source: img2, total: countDateCeter?.cabinet || 0 },]);
    setTotal(res2.total);
    setHealthCnt(res2.data[0]?.value||0);
    let nowA = [{value:2*(res2.total)/98},...(res2.data)].map(item => (item.value / ((res2.total)+2*(res2.total)/98)) * 100);
    setArrPre(nowA.join(','))
    // console.log(arrPre,'healthCnt')
}
 

// useEffect(() => {//获取用户信息
//   const getUserInfo = async () => {
//     const res = await AsyncStorage.getItem('userInfo');
//     console.log(res,'user')
//     res && setUserInfo(JSON.parse(res))
//   }
//   getUserInfo()
// }, [])
// console.log('innnnnner')

useEffect(() => {//初次获取数据
    // console.log('innnnnner121212')
    const getUserInfo = async () => {
        const res = await AsyncStorage.getItem('userInfo');
        console.log(res,'user')
        res && setUserInfo(JSON.parse(res))
      }
    const getHomeInfo = async () => {
        LoadingUtil.showLoading('数据加载中...');

        const res1 = await getFetch('/statisticalReport/statisticalHeader', navigation)
        // setInfo(res1);
      
        const res2 = await getFetch('/statisticalReport/countServerHealth', navigation)
        initChart(res1,res2)
        const res3 = await getFetch('/dataCenter/queryDeviceStatusGroupByDataCenter', navigation)
        // console.log(naguantotal)
        setDClist([...res3])
        LoadingUtil.dismissLoading();
        setIsrefresh(false);
      }
      getUserInfo()

      getHomeInfo()
    //   console.log(BlurView,'BlurView')
  }, [])

React.useLayoutEffect(() => {
    // console.log('feishu'+(Math.floor(Math.random() * 10) + 1),'32323')
    navigation.setOptions({
      headerStyle: commonSty.headerStyleDashBoard,
      headerTitle: () => (
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
          alignItems: 'center',
          marginTop: getHeightDp(10),
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: "center",
            justifyContent: 'space-around',
          }}>
            <Avatar
              titleStyle={{ fontSize: 12 }}
              onPress={() => navigation.openDrawer()}
              rounded
              title={userInfo.userName}
              containerStyle={{ backgroundColor: colors.feishu12 }}
            />
            <Text h4 style={{ marginLeft: getWidthDp(20) }}>首页</Text>
          </View>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
            alignItems: 'center',
            marginTop: getHeightDp(10)
          }}>
            <View style={{
              flexDirection: 'row',
              alignItems: "center",
              justifyContent: 'space-around',
            }}>
              <Avatar
                titleStyle={{ fontSize: 12 }}
                onPress={() => navigation.openDrawer()}
                rounded
                title={userInfo.userName}
                containerStyle={{ backgroundColor: colors[userInfo.color] }}
              />
              <Text h4 style={{ marginLeft: getWidthDp(20) }}>首页</Text>
            </View>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
            }}>
              <MaterialIcons
                name="qr-code-scanner"
                size={25}
                color='black'
                onPress={checkScan}
              />
            </View>
          </View>
        </View>
      )
    });
  }, [userInfo]);
  useFocusEffect(
      ()=>{
          scrollViewRef.current?.scrollTo({x:0,y: 0,animated: false});
      }
  );
//   useFocusEffect(
//     React.useCallback(() => {
//       const backAction = () => {
//         Alert.alert("提示", "确定要退出？", [
//           {
//             text: "取消",
//             onPress: () => null,
//             style: "cancel"
//           },
//           {
//             text: "确定", onPress: () => {
//               BackHandler.exitApp()
//             }
//           }
//         ]);
//         return true;
//       };
//       const backHandler = BackHandler.addEventListener(
//         "hardwareBackPress",
//         backAction
//       );
//       return () => backHandler.remove();
//     }, [])
//   );


  //   const runOnPress = () => {
  //     Animated.spring(anim, {
  //       toValue: 0,
  //       velocity: 7,
  //       tension: -20,
  //       friction: 3,
  //       useNativeDriver: false
  //     }).start(({ finished }) => {
  //       /* 动画完成的回调函数 */

  //     });;
  //   }

  //   useFocusEffect(
  //     useCallback(() => {
  //       runOnPress()
  //     })
  //   )

  // console.log('indextabBarHeight', tabBarHeight)
  // console.log('indexheaderHeight', headerHeight, StatusBar.currentHeight)



  //   const dataCenters = [
  //     { title: '上海数据中心', source: sjzx, key: 1 },
  //     { title: '北京数据中心', source: sjzx, key: 2 },
  //     { title: '江苏数据中心', source: sjzx, key: 3 },
  //   ]
  //   const { data=[]  } = naguantotal
  //   {data:[{name:'健康',value:10000},
  //   {name:'轻微',value:20000},
  //   {name:'警告',value:30000},
  //   {name:'严重',value:40000},
  //   {name:'未知',value:50000},]}//naguantotal

  //   const total = data.reduce((x, y) => {
  //     x = x + y.value
  //     return x
  //   }, 0)
  //   const healthCnt = data[0].value;
  //   console.log(healthCnt,'healthCnt')
  //   const defatulV = 2*total/98;
  //   const arrPre = [{value:defatulV},...data].map(item => (item.value / (total+defatulV)) * 100)
  // 0: {name: '健康', value: 1}
  // 1: {name: '轻微', value: 0}
  // 2: {name: '警告', value: 0}
  // 3: {name: '严重', value: 1}
  // 4: {name: '未知', value: 0}

//  const  _onScroll =(event)=> {
//     let y = event.nativeEvent.contentOffset.y;
//     console.log(y,'yyyyyyyyyy')
//  if(y>250) {
//         navigation.setOptions({
//             // header: null,
//             // headerStyle: {opacity: 0,},
//             headerTransparent : true
//         })

//     } else {
//         navigation.setOptions({
//             headerTransparent : false,
//             // headerStyle: {opacity: 1-(y / 250)},
//         })
//     } 
// }
  return (
    <ScrollView
    ref={scrollViewRef}
      style={{
        flex: 1,
        // backgroundColor: colors.bg0,
      }}
      showsVerticalScrollIndicator={false}
    //   onScroll={(event) => _onScroll(event)}
    //   onScroll={Animated.event([
    //     {
    //       nativeEvent: {
    //         contentOffset: {
    //           y: scrollY
    //         }
    //       },
    //     }
    //   ], { useNativeDriver: false })}
      refreshControl={
        <RefreshControl
          title="正在加载中……"
          //   color="#ccc"
          refreshing={isrefresh}
          colors={[colors.blue200, colors.blue]}
          onRefresh={() => {
            getApi()
          }}
        />
      }
    >
          {/* <WaterMarkView> */}

        <View style={[styles.container]}>

      <ConfirmModal isVisible={modalVisable}  title='需要获得相机权限'
       message='请在设置中开启相机权限,以便扫描二维码' confirmBtnName="设置" fnConfirm={jumpSystem} fnCancel={setModalVisable} />
        {
              useMemo(() => {
                return (
                    <>

                    <Necharts
            arrPre={arrPre}
            colorList={colorList}
            total={total}
            healthCnt={healthCnt}
          />
         </>
                )
            }, [arrPre])
        }
        

          <View style={[styles.yy,
          {
            flexDirection: "row",
            justifyContent: 'space-around',
            alignSelf: 'center',
            width: windowWidth * 0.9,
            // marginTop:-getHeightDp(30),
            // marginBottom:getHeightDp(10),
            // backgroundColor: colors.grey5,
            borderRadius: 5,
          }]}>


            {naguantotal.data.map((item, index) => {
              //   const len = {
              //     0: -300,
              //     1: -150,
              //     2: 0,
              //     3: 150,
              //     4: 300
              //   }

              return <RenderItem key={index + 'nt'} index={index} item={item} total={total} colorList={colorList} />
              //   <Animated.View
              //     key={index}
              //     style={[{
              //       transform: [
              //         {
              //           scale: anim.interpolate({
              //             inputRange: [0, 1],
              //             outputRange: [1, 2],
              //           })
              //         },
              //         {
              //           translateX: anim.interpolate({
              //             inputRange: [0, 1],
              //             outputRange: [0, len[index]],
              //           })
              //         },
              //         {
              //           rotateZ: anim.interpolate({
              //             inputRange: [0, 1],
              //             outputRange: [
              //               '0deg', '180deg'
              //             ],
              //           })
              //         },
              //         {
              //           rotateY: anim.interpolate({
              //             inputRange: [0, 1],
              //             outputRange: [
              //               '0deg', '720deg'
              //             ],
              //           })
              //         },
              //       ]
              //     }
              //     ]}
              //     >
              //     <RenderItem key={index} index={index} item={item} total={total} colorList={colorList} />
              //   </Animated.View>
            }

            )}
          </View>
          <WaterMarkView>
          <DividerCom title="实时状况" style={{fontWeight:'bold'}}/>
</WaterMarkView>
          <View style={styles.row2}>
            {sources.map(({ title, source, total }, index) =>

              <LinearGradient
                key={index + 'ss'}
                colors={['#ffffff', '#ffffff', statusColorList[index]]}
                locations={[0.1, 0.95, 1]}
                style={[styles.yy, {
                  //   paddingTop: getHeightDp(10),
                  //   paddingBottom:getHeightDp(20),
                  paddingLeft: getWidthDp(30),
                  marginBottom: '4%',
                  width: "48%",
                  height: getHeightDp(150),
                  //   elevation:5,
                  //   borderWidth:1,
                  //   borderColor:colors.grey100,
                  //   borderStyle:'dashed',
                  //   backgroundColor: 'rgba(255,255,255,0.1)',
                  flexDirection: 'column',
                  justifyContent: 'space-evenly',
                  borderRadius: 5
                }]}>
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingRight: getWidthDp(40),
                  paddingBottom: getHeightDp(10),
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  alignItems: 'center',
                }}>
                  <View>
                    <Text style={{ color: statusColorFontList[index], fontSize: getFontDp(60), fontWeight: '500' }}>{total > 99999 ? '99999+' : total}</Text>
                    <Text style={{
                      color: colors.grey2, paddingLeft: getWidthDp(10),
                    }}>{title}</Text>
                  </View>
                  <Image
                    style={index === 1 ? styles.imgSpc : styles.imgSty}
                    source={source}
                  />
                </View>
              </LinearGradient>
            )}
          </View>

          <WaterMarkView>

          <DividerCom title="数据中心" ps="(仅统计设备数)" />

          <View style={[styles.row3]}>
            {dClist.map(({ health,warning, name },index) =>

              <LinearGradient
                colors={['#fff', '#fff', '#00e9e370']}
                locations={[0.1, 0.95, 1]}
                style={[styles.item3, styles.yy,{marginLeft:(index%3)===1?getWidthDp(20):0,marginRight:(index%3)===1?getWidthDp(20):0}]}
                key={name+'dc'}
              >

                <View style={{
                  // backgroundColor: colors.grey4,
                  elevation: 10,
                  width: getWidthDp(80),
                  height: getWidthDp(80),
                  backgroundColor: 'white',
                  borderRadius: getWidthDp(40),
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'absolute',
                  top: -getHeightDp(40),
                }}>
                  <Image
                    style={styles.imgSty1}
                    source={sjzx}
                  />
                </View>

                <View style={{ alignItems: 'center', marginTop: getHeightDp(20), width: '100%' }}>
                  <Text style={{ marginTop: getHeightDp(10) }}>
                    {name}
                  </Text>

                  <Text style={{ marginTop: getHeightDp(10) }}>
                    <Badge value={`正常:${health > 99999 ? '99999+' : health}`}
                      badgeStyle={{ width: getWidthDp(150), backgroundColor: colors.ok }} />
                  </Text>
                  <Text style={{ marginTop: getHeightDp(10) }}>
                    <Badge value={`异常:${warning > 99999 ? '99999+' : warning}`}
                      badgeStyle={{ width: getWidthDp(150), backgroundColor: colors.critical }} />
                  </Text>
                </View>

              </LinearGradient>

            )}
          </View>
        </WaterMarkView>
        </View>
        {/* </WaterMarkView> */}


    </ScrollView >
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bg1,
  },
  absolute: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0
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
    justifyContent: "flex-start",
    // marginBottom: getHeightDp(20),
   
    marginTop: getHeightDp(40),
    alignSelf: 'center',
  },

  item3: {
    marginBottom: getHeightDp(60),
    width: "31%",
    paddingBottom:getHeightDp(10),
    height: getHeightDp(190),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,

  },
  imgSty: {
    width: getWidthDp(80),
    height: getWidthDp(80)
  },
  imgSpc: {
    width: getWidthDp(80),
    height: getWidthDp(60)
  },
  imgStySmall: {
    width: getWidthDp(35),
    height: getWidthDp(35)
  },
  imgSty1: {
    width: getWidthDp(80),
    height: getWidthDp(80),
    // position: "absolute",
    // zIndex:1111,
    // top: 0,
    // left: 0,
    // bottom: 0,
    // right: 0
  },
  yy: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 15,
  }
});

