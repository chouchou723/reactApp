import React, { useEffect, useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  TouchableHighlight,
  Animated
} from 'react-native';
import { Text, Badge, Card, FAB } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import { getFetch } from '../../../../../utils'
import AnimatedView from '../../../../components/AnimatedView';
import { hdp, wdp, pTx } from '../../../../../size';
const { width, height } = Dimensions.get("window"); //第一种写法
import fwq from '../../home/imgs/7.png'
import HeaderTool from '../../../../components/HeaderTool';
import colors from '../../../../config/colors'

const NAME1 = '厂商型号'
const NAME2 = '资产类型'
const NAME3 = '资产状态'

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
  const [name1, setName1] = useState(NAME1)
  const [name2, setName2] = useState(NAME2)
  const [name3, setName3] = useState(NAME3)
  const [isOpen1, setIsOpen1] = useState(false)
  const [isOpen2, setIsOpen2] = useState(false)
  const [isOpen3, setIsOpen3] = useState(false)
  const [isShowSearch, setIsShowSearch] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [openSpeedDial, setOpenSpeedDial] = useState(false)


  useEffect(() => {
    const getApi1 = async () => {
      const res = await getFetch(`/assetManagement/queryManufacturerTree`, navigation)
      const cs = getList(res)
      setCascade1(cs)
    }

    const getApi2 = async () => {
      const res = await getFetch(`/assetManagement/queryDeviceClassifyByRole`, navigation)
      const cs = getList(res?.data)
      setCascade2(cs)
    }

    getApi1()
    getApi2()
  }, [])

  const cascadesData = {
    1: cascade1,
    2: cascade2,
    3: cascade3
  }[curCascade]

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
      const res = await getFetch(url, navigation)

      setCount(res.count)
      setData(page === 1 ? res.data : [...data, ...res.data])
      setShowFoot(0)
      setPage(init ? 1 : page)
    }
    getData()
  }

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

  const handleGoDetail = (gid) => {
    navigation.navigate('zichan_details', { guid: gid })
  }


  const renderItem = (renderProps) => {
    const { manufacturer, deviceName, healthStatus = '', ip, serialNum, joinDeviceType, guid } = renderProps.item
    return (
      <TouchableOpacity onPress={() => handleGoDetail(guid)}>
        <Card containerStyle={{ borderRadius: 10 }}>
          <View
            style={{
              marginBottom: hdp(10),
              flexDirection: 'row',
              justifyContent: 'space-between'
            }}>
            <Text>
              <Badge
                status={healthStatus === 'OK' ? 'success' : 'error'}
              />
              &nbsp;{deviceName}
            </Text>

            <Text
              style={{
                fontSize: 12,
                color: colors.grey1
              }}
            >{joinDeviceType?.split('-')[0]}
            </Text>

          </View>
          <Card.Divider />
          <View>
            <Text style={{ color: colors.grey3 }}>IP:{ip}</Text>
            <Text style={{ color: colors.grey3 }}>序列号:{serialNum}</Text>
            <Text style={{ color: colors.grey3 }}>厂商型号:{manufacturer}</Text>
          </View>
        </Card>
      </TouchableOpacity>

    );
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


  const onSubmitEditing = (input_value) => {
    handleSearch(true, input_value.nativeEvent.text)
  }

  const handleClearInput = () => {
    handleSearch(true, '')
  }

  const handleToSearch = () => {
    setIsShowSearch(true)
  }

  const handleToHeader = () => {
    setIsShowSearch(false)
  }

  const handleClickMenu1 = () => {
    setTimeout(() => {
      setIsOpen2(false)
      setIsOpen1(!isOpen1)
    }, 0)

  }

  const handleClickMenu2 = () => {
    setTimeout(() => {
      setIsOpen1(false)
      setIsOpen2(!isOpen2)
    }, 0)

  }

  const handleClickMenu3 = () => {
    setTimeout(() => {
      setIsOpen1(false)
      setIsOpen2(false)
      setIsOpen3(!isOpen3)
    }, 0)

  }

  const handSelectSubmit1 = (selects) => {
    console.log('selects', selects[1]['name'])
    setIsOpen1(false)
    setCondition1(selects)
    setName1(selects[1].name)
  }

  const handSelectSubmit2 = (selects) => {
    console.log('selects', selects[0]['name'])
    setIsOpen2(false)
    setCondition2(selects)
    setName2(selects[0].name)
  }

  const handSelectSubmit3 = (selects) => {
    console.log('selects', selects[2]['name'])
    setIsOpen3(false)
    setCondition3(selects)
    setName3(selects[2].name)
  }
  const clearSelectedItem1 = () => {
    setIsOpen1(false)
    setCondition1([])
    setName1(NAME1)
  }
  const clearSelectedItem2 = () => {
    setIsOpen2(false)
    setCondition2([])
    setName2(NAME2)
  }
  const clearSelectedItem3 = () => {
    setIsOpen3(false)
    setCondition3([])
    setName3(NAME3)
  }

  const resetPosition = () => {
    return { position: isOpen1 || isOpen2 || isOpen3 ? 'absolute' : 'relative' }
  }

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: { height: hdp(90) },
      headerTitle: () => <HeaderTool
        title='资产'
        isShowSearch={isShowSearch}
        onSubmitEditing={onSubmitEditing}
        handleToHeader={handleToHeader}
        handleClearInput={handleClearInput}
        handleToSearch={handleToSearch}
        name1={name1}
        name2={name2}
        name3={name3}
        isOpen1={isOpen1}
        isOpen2={isOpen2}
        isOpen3={isOpen3}
        handleClickMenu1={handleClickMenu1}
        handleClickMenu2={handleClickMenu2}
        handleClickMenu3={handleClickMenu3}
      />
    });
  }, [navigation, isShowSearch, name1, name2, name3, isOpen1, isOpen2, isOpen3]);
  //isShowSearch, name1, name2, name3, isOpen1, isOpen2, isOpen3

  // React.useLayoutEffect(() => {
  //   navigation.setOptions({
  //     headerRight: () => (
  //       <Icon
  //         name="add-circle-outline"
  //         size={24}
  //         color='white'
  //         onPress={() => navigation.navigate('zichan_add')}
  //       />
  //     ),
  //     headerTitle: () =>
  //       <View
  //         style={{
  //           height: 30,
  //           backgroundColor: "#fff",
  //           borderRadius: pTx(10),
  //           paddingLeft: pTx(25),
  //           flexDirection: 'row',
  //           alignItems: 'center',
  //           justifyContent: 'space-between'
  //         }} >
  //         <TextInput
  //           underlineColorAndroid="transparent"
  //           placeholder="资产名称/IP/序列号"
  //           style={{ width: '70%', height: 50 }}
  //           onChangeText={onChangeText}
  //           value={inputValue}
  //           onSubmitEditing={onSubmitEditing}
  //         >
  //         </TextInput>
  //         <View style={{ flexDirection: 'row', alignItems: 'center', paddingRight: 10 }}>
  //           <TouchableOpacity onPress={handleSearchByInput}>
  //             <Text style={{ color: '#0391ff', fontSize: pTx(14) }}>搜索</Text>
  //           </TouchableOpacity>
  //           <TouchableOpacity
  //             onPress={() => setInputValue('')}><Icon name="ios-close" size={pTx(15)} />
  //           </TouchableOpacity>
  //         </View>
  //       </View>

  //   });
  // }, [navigation, inputValue]);

  return (
    <>
      <View style={{
        backgroundColor: colors.bg1
      }}>


        <AnimatedView
          name={name1}
          label='name'
          value='id'
          children='list'
          options={cascade1}
          isOpen={isOpen1}
          handSelectSubmit={handSelectSubmit1}
          menuLevel={2}
          fadeAnim={fadeAnim}
          clearSelectedItem={clearSelectedItem1}
        />

        <AnimatedView
          label='name'
          value='id'
          children='list'
          options={cascade2}
          isOpen={isOpen2}
          handSelectSubmit={handSelectSubmit2}
          menuLevel={1}
          fadeAnim={fadeAnim}
          clearSelectedItem={clearSelectedItem2}
        />

        <AnimatedView
          label='name'
          value='id'
          children='list'
          options={cascade3}
          isOpen={isOpen3}
          handSelectSubmit={handSelectSubmit3}
          menuLevel={3}
          fadeAnim={fadeAnim}
          clearSelectedItem={clearSelectedItem3}
        />


        <View style={[
          { width: '100%', },
          resetPosition()
        ]}>
          <FlatList
            showsVerticalScrollIndicator={false}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.08}
            data={data}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            ListFooterComponent={renderFooter}
          />
        </View>

        <TouchableHighlight
          onPress={() => navigation.navigate('zichan_add')}
        >
          <View
            style={{
              position: 'absolute',
              bottom: 10,
              right: 10,
              width: 30,
              height: 30,
              backgroundColor: colors.feishu12,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 25
            }}>
            <Text style={{ color: 'white', fontSize: 20 }}>+</Text>
          </View>
        </TouchableHighlight>

      </View>

    </>

  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    height: hdp(20),
    justifyContent: 'center',
  },
});