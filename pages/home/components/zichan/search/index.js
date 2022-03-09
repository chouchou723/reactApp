import React, { useEffect, useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Animated
} from 'react-native';
import { Text, Image, Badge, SearchBar } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import { getFetch } from '../../../../../utils'
import CascadePickerCom from '../../../../components/CascadePickerCom'
import { pTx } from '../../../../../size';
const { width, height } = Dimensions.get("window"); //第一种写法

import fwq from '../../home/imgs/资产.png'

const getList = (arr, arrList = []) => {
  arr.map(item => {
    const obj = {}
    obj.name = item.label
    obj.id = item.id
    arrList.push(obj)
    if (item.children) {
      obj.list = []
      getList(item.children, obj.list)
    }
  })
  return arrList
}

const ConditionCom = ({ conditions, setConditions }) => {
  if (Array.isArray(conditions) && conditions.length > 0) {
    return (
      <View style={styles.tagItem}>
        <View>
          <Text numberOfLines={1}>{conditions.map(item => item.name).join('/')}</Text>
        </View>
        <View style={{ width: pTx(15) }}>
          <TouchableOpacity
            onPress={() => setConditions([])}
          >
            <Icon name="ios-close-circle-outline" size={pTx(15)} />
          </TouchableOpacity>
        </View>
      </View>
    )
  }
  return null
}

export default (props) => {
  const { navigation } = props
  const opt = props?.route?.params?.opt //详情处理跳转刷新页面

  const [inputValue, setInputValue] = useState('')
  const [cascade1, setCascade1] = useState([])
  const [cascade2, setCascade2] = useState([])
  const [cascade3, setCascade3] = useState([
    {
      "name": "已接受",
      "id": 'receive'
    },
    {
      "name": "已入库",
      "id": 'reserve'
    },
    {
      "name": "已上架",
      "id": 'onShelf'
    },
    {
      "name": "已下架",
      "id": 'offShelf'
    },
    {
      "name": "已迁出",
      "id": 'emigrate'
    }
  ])
  const [condition1, setCondition1] = useState([])
  const [condition2, setCondition2] = useState([])
  const [condition3, setCondition3] = useState([])
  const [modalVisible, setModalVisible] = useState(false);
  const [curCascade, setCurCascade] = useState(1);
  const [menuLevel, setMenuLevel] = useState(0);
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)

  const [headerTop, setHeaderTop] = useState(new Animated.Value(0))
  const ref = useRef({})

  useEffect(() => {
    ref.current.top = headerTop.interpolate({
      inputRange: [0, 270, 271, 280],
      outputRange: [0, -80, -80, -80]
    })

    ref.current.animatedEvent = Animated.event([
      {
        nativeEvent: {
          contentOffset: { y: headerTop }
        }
      }
    ])
  }, [])


  useEffect(() => {
    const getApi1 = async () => {
      const res = await getFetch(`/assetManagement/queryManufacturerTree`, navigation)
      console.log('queryManufacturerTree', res)
      const cs = getList(res)
      setCascade1(cs)
    }

    const getApi2 = async () => {
      const res = await getFetch(`/assetManagement/queryDeviceClassifyByRole`, navigation)
      const cs = getList(res?.data)
      setCascade2(cs)
    }

    // const getApi3 = async () => {
    //   const res = await getFetch(`/dataCenter/queryDataCenterTreeByRole`, navigation)
    //   console.log('queryDataCenterTreeByRole', res[0].children)
    //   const cs = getList(res[0].children)
    //   setCascade3(cs)
    // }
    getApi1()
    getApi2()
    // getApi3()
  }, [])

  const cascadesData = {
    1: cascade1,
    2: cascade2,
    3: cascade3
  }[curCascade]

  console.log('cascadesData', cascadesData)

  console.log('condition1', condition1)
  console.log('condition2', condition2)
  console.log('condition3', condition3)
  // search

  const productName = condition1.map(item => item.name)[1]
  const assetStatus = condition3.map(item => item.id)[0]
  const deviceType = (condition2 || []).map(it => it?.id)?.join('-')

  const handleSearch = (init, searchText = '') => {
    const getData = async () => {

      let url = `/assetManagement/queryAssetsByCondition?page=${page}`

      if (productName) {
        url += `&productName=${productName}`
      }
      if (assetStatus) {
        url += `&assetStatus=${assetStatus}`
      }
      if (deviceType) {
        url += `&deviceType=${deviceType}`
      }
      if (searchText) {
        url += `&serialNum=${searchText}`
      }
      console.log('url', url)
      const res = await getFetch(url, navigation)

      setCount(res.count)
      setData(page === 1 ? res.data : [...data, ...res.data])
      setShowFoot(0)
      setPage(init ? 1 : page)
    }
    getData()
  }


  console.log(opt)
  useEffect(() => {
    if (opt) {
      if (page !== 1) {
        setPage(1)
      }
      if (page === 1) {
        handleSearch(true)
      }
    }
  }, [opt])

  useEffect(() => {
    handleSearch(false)
  }, [page])

  useEffect(() => {
    handleSearch(true)
  }, [assetStatus, productName, inputValue])

  const handleGoDetail = (item) => {
    navigation.navigate('zichan_details', { item: item })
  }

  const renderItem = (renderProps) => {
    const { manufacturer, deviceName, healthStatus = '', ip, serialNum, joinDeviceType, guid } = renderProps.item
    return (
      <TouchableOpacity onPress={() => handleGoDetail(renderProps.item)}>
        <View
          style={{
            marginBottom: pTx(10),
            backgroundColor: 'white',
            padding: pTx(10),
            // height: pTx(100),
            borderRadius: pTx(10),
            color: 'black',
            justifyContent: 'space-around'
          }}
        >
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <View style={{ paddingRight: 10 }}>
              <Image
                source={fwq}
                style={{ width: 50, height: 50 }}
                PlaceholderContent={<ActivityIndicator />}
              />
            </View>

            <View style={{ flex: 1 }}>
              <View style={{ justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Badge status={healthStatus === 'OK' ? "success" : "error"} />
                  <Text style={{ fontSize: 16 }}>
                    &nbsp;{deviceName}
                  </Text>
                </View>
                <View style={{
                  backgroundColor: '#E0FFFF',
                  borderRadius: pTx(5),
                  padding: pTx(2),
                  width: pTx(50),
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: 'center',
                  borderColor: '#20B2AA',
                  borderWidth: 0.5
                  // marginLeft: pTx(5)
                }}>
                  <Text style={{
                    fontSize: pTx(10),
                    color: '#20B2AA',
                    // width: 50,
                    textAlign: 'center'
                  }}>
                    {joinDeviceType?.split('-')[0]}
                  </Text>
                </View>
              </View>
              <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                <Text>IP:<Text style={{ color: '#696969' }}>{ip}</Text></Text>
              </View>
              <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                <Text>序列号:<Text style={{ color: '#696969' }}>{serialNum}</Text></Text>
              </View>
              <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                <Text>厂商型号:<Text style={{ color: '#696969' }}>
                  {manufacturer + '/' + deviceName}
                </Text></Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  const handleSearchByInput = () => {
    handleSearch(true, inputValue)
  }

  const onChangeText = (value) => {
    console.log(value)
    setInputValue(value)
  }

  const onSubmitEditing = () => {

  }


  const onEndReached = (num) => {
    //如果是正在加载中或没有更多数据了，则返回
    if (showFoot != 0) {
      return;
    }
    //如果当前页大于或等于总页数，那就是到最后一页了，返回
    if (page >= Math.ceil(count / 10)) {
      setShowFoot(1)
    } else {
      setPage(page + 1)
      setShowFoot(2)
    }
  }

  const renderFooter = () => {
    if (showFoot === 1) {
      return (
        <View style={styles.footer}>
          <Text>没有更多数据了</Text>
        </View>
      );
    } else if (showFoot === 2) {
      return (
        <View style={styles.footer}>
          <Text>正在加载更多数据...</Text>
        </View>
      );
    } else if (showFoot === 0) {
      return (
        <View style={styles.footer}>
          <Text></Text>
        </View>
      );
    }
  }

  const handleCancel = () => {
    setModalVisible(false)
  }
  const handleConfirm = (dataArray) => {

    if (curCascade === 1) {
      setCondition1(dataArray)
    }
    if (curCascade === 2) {
      setCondition2(dataArray)
    }
    if (curCascade === 3) {
      setCondition3(dataArray)
    }
    setModalVisible(false)
  }

  const handleSelect = (num) => {
    setCurCascade(num)
    setModalVisible(true)
    if (num === 1) { // 厂商型号是2级菜单
      setMenuLevel(2)
    }
    if (num === 2) {// 健康状态是1级菜单
      setMenuLevel(3)
    }
    if (num === 3) {// 上架位置是3级菜单
      setMenuLevel(1)
    }
  }


  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Icon
          name="add-circle-outline"
          size={24}
          color='white'
          onPress={() => navigation.navigate('zichan_add')}
        />
      ),
      headerTitle: () =>
        <View
          style={{
            height: 30,
            backgroundColor: "#fff",
            borderRadius: pTx(10),
            paddingLeft: pTx(25),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between'
          }} >
          <TextInput
            underlineColorAndroid="transparent"
            placeholder="资产名称/IP/序列号"
            style={{ width: '70%', height: 50 }}
            onChangeText={onChangeText}
            value={inputValue}
            onSubmitEditing={onSubmitEditing}
          >
          </TextInput>
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingRight: 10 }}>
            <TouchableOpacity onPress={handleSearchByInput}>
              <Text style={{ color: '#0391ff', fontSize: pTx(14) }}>搜索</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setInputValue('')}><Icon name="ios-close" size={pTx(15)} />
            </TouchableOpacity>
          </View>
        </View>

    });
  }, [navigation, inputValue]);

  return (
    <View style={{
      marginTop: pTx(15),
      paddingRight: pTx(15),
      paddingLeft: (15),
      height: height - pTx(80)
    }}>
      <Animated.View style={{ top: ref.current.top }}>
        <View style={styles.search}>

          {[
            { name: '厂商型号', key: 1 },
            { name: '资产类型', key: 2 },
            { name: '资产状态', key: 3 }
          ]
            .map(item => <TouchableOpacity onPress={() => handleSelect(item.key)}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <Text style={{ color: '#696969' }}>{item.name}</Text>
                <Icon
                  name={
                    curCascade === item.key && modalVisible
                      ? 'chevron-down-outline' : 'chevron-up-outline'}
                  size={18}
                  color='#696969'
                />
              </View>
            </TouchableOpacity>)}
        </View>

      </Animated.View>
      <Animated.View style={[styles.tagsty, { top: ref.current.top }]}>

        <ConditionCom
          conditions={condition1}
          setConditions={setCondition1}
        />

        <ConditionCom
          conditions={condition2}
          setConditions={setCondition2}
        />

        <ConditionCom
          conditions={condition3}
          setConditions={setCondition3}
        />

      </Animated.View>

      <CascadePickerCom
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        cascadesData={cascadesData}
        handleCancel={handleCancel}
        handleConfirm={handleConfirm}
        menuLevel={menuLevel}
      />
      <Animated.View style={{ top: ref.current.top }}>
        <SafeAreaView style={styles.safecontainer}>
          <FlatList
            showsVerticalScrollIndicator={false}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.08}
            data={data}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            ListFooterComponent={renderFooter}
            onScroll={ref.current.animatedEvent}
          />
        </SafeAreaView>

      </Animated.View>

    </View>
  );
}

const styles = StyleSheet.create({
  safecontainer: {
    //  marginTop: StatusBar.currentHeight || 0,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: pTx(10),
    marginVertical: pTx(8),
    marginHorizontal: pTx(16),
  },
  title: {
    fontSize: pTx(32),
  },
  footer: {
    flexDirection: 'row',
    height: pTx(30),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: pTx(50),
  },
  search: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 10
  },
  searchItem: {
    padding: pTx(10),
    backgroundColor: 'oldlace',
    borderWidth: 1,
    borderColor: '#FFFAF0',
    borderRadius: pTx(10)
  },
  tagItem: {
    // backgroundColor: 'yellow',
    padding: pTx(5),
    width: pTx(100),
    marginRight: pTx(10),
    flexWrap: 'nowrap',
    flexDirection: 'row',
    alignItems: 'center'
  },
  tagsty: {
    fontSize: pTx(5),
    flexWrap: 'nowrap',
    flexDirection: 'row',
    color: 'black'
  }
});