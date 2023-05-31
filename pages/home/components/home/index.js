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
  NativeModules,
  Platform,
  Linking
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import { Image, Badge, Avatar, Text } from '@rneui/themed'
import Necharts from './components/necharts'
import { fetchApi, LoadingUtil, ConfirmUtil } from '@utils'
import img1 from './imgs/top1.png'
import img2 from './imgs/top6.png'
import img3 from './imgs/rackicon.png'
import img4 from './imgs/top2.png'
import img5 from './imgs/top3.png'
import img6 from './imgs/6.png'
import sjzx from './imgs/7.png'

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import { WaterMarkViewCom, DividerCom } from '@components'
const windowWidth = Dimensions.get('window').width;
import { getFontDp, getHeightDp, getWidthDp } from '@size';
import { useFocusEffect } from '@react-navigation/native';
import { colors, commonSty } from '@config'
import { openSettings, PERMISSIONS, request } from 'react-native-permissions';
import { useBottomAnimatedHooks, userInfohooks } from '@usehooks';
import { DynamicStyleSheet, useDynamicValue, useDarkMode } from 'react-native-dynamic';
import { HeaderTool } from '@/components/Header';
import { color } from 'react-native-reanimated';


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
      colors={[useDynamicValue(colors.pwhite, colors.grey500), colors.unknow,]}
      locations={[0.95, 1]}
      style={[
        styles.linearGradientContainer,
        curSty
      ]}>

      <View style={styles.linearGradientItem}>
        <View style={{
          width: getWidthDp(30),
          height: getWidthDp(30),
          backgroundColor: colorList[index + 1][1],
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
  const isDarkMode = useDarkMode();
  const placeholderColor = useDynamicValue(colors.pwhite, colors.grey500)

  const scrollViewRef = useRef(null);
  const [isrefresh, setIsrefresh] = useState(false)
  const [naguantotal, setnaguantotal] = useState({
    data: [{ name: '健康', value: 0 },
    { name: '轻微', value: 0 },
    { name: '警告', value: 0 },
    { name: '严重', value: 0 },
    { name: '未知', value: 0 },]
  });
  const [dClist, setDClist] = useState([]);
  const [total, setTotal] = useState(0);
  const [healthCnt, setHealthCnt] = useState(0);
  const [arrPre, setArrPre] = useState('');
  const { compositeAnim, TabBarIcon } = useBottomAnimatedHooks(0)
  const [sources, setSources] = useState([
    { title: '设备总数', source: img1, total: 0 },
    { title: '设备纳管', source: img3, total: 0 },
    { title: '告警总数', source: img6, total: 0 },
    { title: '数据中心', source: img4, total: 0 },
    { title: '机房数量', source: img5, total: 0 },
    { title: '机柜数量', source: img2, total: 0 },
  ]);
const offenAction = [
    // {label:'设备接收',value:1,icon:"local-shipping",iconColor:'#229efd',fromTo:'deviceAccept'},
{label:'设备上架',value:2,icon:"login",iconColor:'#1fd0a2',fromTo:'deviceUp'},
{label:'设备下架',value:3,icon:"logout",iconColor:'#ffc801',fromTo:'deviceDown'},
{label:'设备报废',value:4,icon:"restore-from-trash",iconColor:'#e80000',fromTo:'deviceTrash'},]
  const userInfo = userInfohooks()

  const colorList = [
    ["transparent", "transparent"],
    ['#60d6b7', '#1fd0a2'],
    ['#ffc801', '#fcd818'],
    ['#ff6106', '#ff5f00'],
    ['#e43a15', '#f10000'],
    ["#cccccc", "#cccccc"],
  ];

  const statusColorList = [
    '#0381ff70', '#fcd81870', '#f1000070', '#4ad99170', '#ff5f0070', '#ffc80070'
  ];
  const statusColorFontList = [
    '#0381ff', '#fcd818', '#f10000', '#4ad991', '#ff5f00', '#ffc800'
  ];

  const checkScan = (fromTo) => {//检查权限
    request(global.os === 'android' ? PERMISSIONS.ANDROID.CAMERA : PERMISSIONS.IOS.CAMERA).then((result) => {
      console.log(result);
      if (result !== 'granted') {
        console.log(ConfirmUtil.showModal)
        ConfirmUtil.showModal({
          title: '需要获得相机权限'
          , message: '请在设置中开启相机权限,以便扫描二维码', confirmBtnName: "设置", fnConfirm: jumpSystem, theme: isDarkMode
        })
      } else if (result === 'granted') {
        navigation.navigate('ScanQRCode', { fromPath: 'home', fromTo })
      }
    })
  }
  const jumpSystem = () => {//跳转到权限
    openSettings().catch(() => console.warn('cannot open settings'));
    // NativeModules.OpenSettings.openNetworkSettings((data) => {
    //   ConfirmUtil.closeModal();
    //   console.log('call back data', data);
    // });
  }

  const getApi = async () => {//手动获取数据

    LoadingUtil.showLoading('数据加载中...');
    const res1 = await fetchApi({ url: '/statisticalReport/statisticalHeader' })
    const res2 = await fetchApi({ url: '/statisticalReport/countServerHealth' })
    const res3 = await fetchApi({ url: '/dataCenter/queryDeviceStatusGroupByDataCenter' })
    setTimeout(() => {
      initChart(res1, res2)
      setDClist(res3)
      LoadingUtil.dismissLoading();
    }, 1000);
    setIsrefresh(false);
  }
  const initChart = (res1, res2) => {//设置上中数据
    const { asset, countDateCeter, warning } = res1;
    setnaguantotal(res2);
    setSources([{ title: '设备总数', source: img1, total: asset?.total || 0 },
    { title: '设备纳管', source: img3, total: res2?.total || 0 },
    { title: '告警总数', source: img6, total: warning?.total || 0 },
    { title: '数据中心', source: img4, total: countDateCeter?.datacenter || 0 },
    { title: '机房数量', source: img5, total: countDateCeter?.machineroom || 0 },
    { title: '机柜数量', source: img2, total: countDateCeter?.cabinet || 0 },]);
    setTotal(res2.total);
    setHealthCnt(res2.data[0]?.value || 0);
    let nowA = [];
    if (global.os === 'android') {
      nowA = [{ value: 2 * (res2.total) / 98 }, ...(res2.data)].map(item => (item.value / ((res2.total) + 2 * (res2.total) / 98)) * 100);

    } else {
      nowA = [...(res2.data)].map(item => (item.value / (res2.total)) * 100);
    }
    // console.log(nowA)
    setArrPre(nowA.join(','))


  }

  useEffect(() => {//初次获取数据
    const getHomeInfo = async () => {
      LoadingUtil.showLoading('数据加载中...');
      const res1 = await fetchApi({ url: '/statisticalReport/statisticalHeader' })
      const res2 = await fetchApi({ url: '/statisticalReport/countServerHealth' })
      initChart(res1, res2)
      const res3 = await fetchApi({ url: '/dataCenter/queryDeviceStatusGroupByDataCenter' })
      setDClist([...res3])
      LoadingUtil.dismissLoading();
      setIsrefresh(false);
    }
    getHomeInfo()
  }, [])


  React.useLayoutEffect(() => {
    navigation.setOptions({
      //   tabBarIcon: props => <TabBarIcon {...props} />,
      headerStyle: {
        height: getHeightDp(150),
        // backgroundColor: isDarkMode ? colors.pblack : colors.pwhite,
        borderBottomWidth: 0,
        elevation: 0
      },
      headerTitle: () => <HeaderTool
        title='首页'
        rightComponent={
          <MaterialIcons
            name="qr-code-scanner"
            size={getFontDp(50)}
            color={isDarkMode ? colors.pwhite : colors.pblack}
            onPress={()=>{checkScan('zichan_details')}}
          />
        }
      // pathName='home'
      // from='zichan'
      />
    });
  }, [
    userInfo, isDarkMode
  ]);

  // React.useLayoutEffect(() => {

  //   navigation.setOptions({
  //     headerStyle: commonSty.headerStyleDashBoard,
  //     headerTitle: () => (
  //       <View style={styles.headerTitleView}>
  //         <View style={styles.AvatarView}>
  //           <Avatar
  //             titleStyle={styles.AvatarTitleStyle}
  //             onPress={() => navigation.openDrawer()}
  //             rounded
  //             title={userInfo.userName.slice(0, 1)}
  //             containerStyle={{ backgroundColor: colors[userInfo.color] }}
  //           />
  //           <Text h4 style={[styles.headerTitle, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>首页</Text>
  //         </View>
  //         <View style={{
  //           flexDirection: 'row',
  //           justifyContent: 'space-around',
  //         }}>
  //           <MaterialIcons
  //             name="qr-code-scanner"
  //             size={25}
  //             color={isDarkMode ? colors.pwhite : colors.pblack}
  //             onPress={checkScan}
  //           />
  //         </View>
  //       </View>
  //     )
  //   });
  // }, [
  //   userInfo, isDarkMode
  // ]);

  useFocusEffect(
    () => {
      scrollViewRef.current?.scrollTo({ x: 0, y: 0, animated: false });
    }
  );

  useFocusEffect(
    React.useCallback(() => {
      const backAction = () => {
        if (global.os === 'android') {
          NativeModules.BackHome.go();
        }
        return true;
      };
      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );
      return () => backHandler.remove();
    }, [])
  );
  return (
    <ScrollView
      ref={scrollViewRef}
      style={{
        flex: 1,
        backgroundColor: isDarkMode ? colors.dkGreyBg : colors.bgwhitep9
      }}
      showsVerticalScrollIndicator={false}

      refreshControl={
        <RefreshControl
          title="正在加载中……"
          refreshing={isrefresh}
          colors={[colors.blue200, colors.blue]}
          onRefresh={() => {
            getApi()
          }}
        />
      }
    >
      <View >
        {/* <ConfirmModal isVisible={modalVisable}  title='需要获得相机权限'
       message='请在设置中开启相机权限,以便扫描二维码' confirmBtnName="设置" fnConfirm={jumpSystem} fnCancel={setModalVisable} /> */}
        {
          useMemo(() => {
            return (
              <WaterMarkViewCom>

                <Necharts
                  arrPre={arrPre}
                  colorList={colorList}
                  total={total}
                  healthCnt={healthCnt}
                />
              </WaterMarkViewCom>
            )
          }, [arrPre])
        }


        <View
          style={[styles.yy,
          styles.RenderItemViewSty
          ]}>

          {naguantotal?.data?.map((item, index) => {
            return <RenderItem key={index + 'nt'} index={index} item={item} total={total} colorList={colorList} />
          }

          )}
        </View>
        <WaterMarkViewCom>
          <DividerCom title="常用操作" style={{ fontWeight: 'bold' }} />
        </WaterMarkViewCom>
        <View style={styles.rowoper}>
          {offenAction.map(({label,value,icon,fromTo,iconColor})=>{
            return (
                <View style={[styles.operView,styles.yy]}   key={value + 'oass'}>
                     <MaterialIcons
            name={icon}
            size={getFontDp(50)}
            color={iconColor}
            onPress={()=>{checkScan(fromTo)}}
          />
          <Text style={{ color: isDarkMode ? colors.pwhite : colors.grey2 }}>{label}</Text>

                </View>
            )
          })}
        </View>
        <WaterMarkViewCom>
          <DividerCom title="实时状况" style={{ fontWeight: 'bold' }} />
        </WaterMarkViewCom>
        <View style={styles.row2}>
          {sources.map(({ title, source, total }, index) =>

            <LinearGradient
              key={index + 'ss'}
              colors={[placeholderColor, statusColorList[index]]}
              locations={[0.95, 1]}
              style={[styles.yy, styles.realTimeStatus]}>
              <View style={styles.realTimeStatusView}>
                <View>
                  <Text style={{ color: statusColorFontList[index], fontSize: getFontDp(60), fontWeight: '500' }}>{total > 99999 ? '99999+' : total}</Text>
                  <Text style={{ color: isDarkMode ? colors.pwhite : colors.grey2 }}>{title}</Text>
                </View>
                <Image
                  style={index === 1 ? styles.imgSpc : styles.imgSty}
                  source={source}
                />
              </View>
            </LinearGradient>
          )}
        </View>
        {dClist.length > 0 ? (
          <WaterMarkViewCom>

            <DividerCom title="数据中心" ps="(仅统计设备数)" isDark={isDarkMode} />

            <View style={[styles.row3]}>
              {dClist.map(({ health, warning, name }, index) =>

                <View
                  key={'dchm' + index}
                  style={[
                    styles.yy,
                    styles.item3,
                    {
                      backgroundColor: placeholderColor,
                      marginLeft: (index % 3) === 1 ? getWidthDp(20) : 0, marginRight: (index % 3) === 1 ? getWidthDp(20) : 0
                    }
                  ]}
                >

                  <View style={[
                    styles.dataCenterView,
                    {
                      backgroundColor: placeholderColor,
                      shadowColor: colors.grey100,
                      shadowOffset: { width: 1, height: 1 },
                      shadowOpacity: 1,
                      shadowRadius: 1.5,
                      zIndex: 99
                    }
                  ]}>
                    <Image
                      style={styles.imgSty1}
                      source={sjzx}
                    />
                  </View>

                  <View
                    style={[
                      styles.yy
                    ]}
                    key={name + 'dc'}
                  >
                    <View style={styles.nameView}>
                      <Text style={[styles.dcText, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>
                        {name}
                      </Text>

                      <Text style={styles.mt10}>
                        <Badge value={`正常:${health > 99999 ? '99999+' : health}`}
                          badgeStyle={styles.badgeStyleOk} />
                      </Text>
                      <Text style={styles.mt10}>
                        <Badge value={`异常:${warning > 99999 ? '99999+' : warning}`}
                          badgeStyle={styles.badgeStyleCritical} />
                      </Text>
                    </View>
                  </View>
                </View>
              )}
            </View>
          </WaterMarkViewCom>
        ) : (null)}

      </View >

    </ScrollView >
  );
}

const styles = StyleSheet.create({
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
  rowoper: {
    width: '90%',
    flexDirection: "row",
    // backgroundColor: '',
    flexWrap: "wrap",
    justifyContent: 'space-between',
    alignSelf: 'center',
    paddingLeft:getWidthDp(20),
    paddingRight:getWidthDp(20),
},
operView:{
    backgroundColor:colors.pwhite,
      height:getHeightDp(120),
      flexBasis:'24.9%',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:getWidthDp(10),
  },
  row3: {
    width: '90%',
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    marginTop: getHeightDp(40),
    alignSelf: 'center',
  },
  item3: {
    marginBottom: getHeightDp(60),
    width: "31%",
    paddingTop: getHeightDp(35),
    paddingBottom: getHeightDp(10),
    paddingLeft: getWidthDp(10),
    paddingRight: getWidthDp(10),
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
  },
  yy: {
    shadowColor: colors.grey500,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 15,
  },
  linearGradientContainer: {
    flexBasis: '20.1%',
    // backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    height: getHeightDp(100),
  },
  linearGradientItem: {
    flexDirection: "row",
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    marginTop: getHeightDp(1),
  },
  headerTitle: { marginLeft: getWidthDp(20), },
  AvatarView: {
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: 'space-around',
  },
  AvatarTitleStyle: {
    fontSize: getFontDp(50),
    marginTop: -getHeightDp(10)
  },
  RenderItemViewSty: {
    flexDirection: "row",
    justifyContent: 'space-around',
    alignSelf: 'center',
    width: windowWidth * 0.9,
    borderRadius: 5,
  },
  nameView: {
    alignItems: 'center', width: '100%',
  },
  mt10: { marginTop: getHeightDp(10) },
  realTimeStatus: {
    // paddingLeft: getWidthDp(30),
    marginBottom: '4%',
    width: "48%",
    height: getHeightDp(150),
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    borderRadius: 5
  },
  realTimeStatusView: {
    paddingLeft: getWidthDp(30),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: getWidthDp(40),
    paddingBottom: getHeightDp(10),
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
  },
  dataCenterView: {
    elevation: 10,
    width: getWidthDp(90),
    height: getWidthDp(90),
    borderRadius: getWidthDp(50),
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: -getHeightDp(40),

  },
  badgeStyleOk: {
    width: getWidthDp(150), backgroundColor: colors.ok, borderColor: colors.ok
  },
  dcText: { marginTop: getHeightDp(10), },
  badgeStyleCritical: {
    width: getWidthDp(150), backgroundColor: colors.critical, borderColor: colors.critical
  }

});

