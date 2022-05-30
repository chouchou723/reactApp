import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  TouchableHighlight,
  Animated,
  RefreshControl
} from 'react-native';
import { Text, Badge, Card } from 'react-native-elements';
import { getFetch, LoadingUtil } from '../../../../utils'
import AnimatedView from '../../../components/AnimatedView';
import { hdp, wdp, pTx } from '../../../../size';
const { width, height } = Dimensions.get("window"); //第一种写法
import HeaderTool from '../../../components/HeaderTool';
import colors from '../../../config/colors'
import Empty from '../../../components/Empty';
import zcRenderItem from '../../../components/RenderItems/zcRenderItem';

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

  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)

  const [name1, setName1] = useState(NAME1)
  const [name2, setName2] = useState(NAME2)
  const [name3, setName3] = useState(NAME3)
  const [isOpen1, setIsOpen1] = useState(false)
  const [isOpen2, setIsOpen2] = useState(false)
  const [isOpen3, setIsOpen3] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const conditionRef = useRef({})

  const [isrefresh, setIsrefresh] = useState(false)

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

  const handleSearch = (init) => {
    const getData = async () => {

      const { manufacturerId, productName, deviceType, assetStatus } = conditionRef.current

      let url = `/assetManagement/queryAssetsByCondition?page=${page}`
      if (manufacturerId !== undefined) {
        url += `&manufacturerId=${manufacturerId}`
      }
      if (productName !== undefined) {
        url += `&productName=${productName}`
      }
      if (assetStatus !== undefined) {
        url += `&assetStatus=${assetStatus}`
      }
      if (deviceType !== undefined) {
        url += `&deviceType=${deviceType}`
      }

      // LoadingUtil.showLoading()
      const res = await getFetch(url, navigation)
      // LoadingUtil.dismissLoading();

      setCount(res.count)
      setData(init ? res.data : [...data, ...res.data])
      setShowFoot(0)
      setPage(init ? 1 : page)
      setIsrefresh(false)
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



  const handleClickMenu1 = () => {
    setTimeout(() => {
      setIsOpen2(false)
      setIsOpen3(false)
      setIsOpen1(!isOpen1)
    }, 0)
  }

  const handleClickMenu2 = () => {
    setTimeout(() => {
      setIsOpen1(false)
      setIsOpen3(false)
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

  const handSelectSubmit1 = (selects) => { //1:manufacturerId-id  >1:productName-label
    if (selects.length === 0) {
      conditionRef.current.manufacturerId = selects[0].id
      setName1(selects[0].name)
    }
    if (selects.length > 0) {
      conditionRef.current.productName = selects[selects.length - 1].name
      setName1(selects[selects.length - 1].name)
    }
    setIsOpen1(false)
    handleSearch(true)
  }

  const handSelectSubmit2 = (selects) => {//deviceType 最后一个
    conditionRef.current.deviceType = selects.map(it => it.id).join('-')
    setIsOpen2(false)
    setName2(selects[selects.length - 1].name)
    handleSearch(true)
  }

  const handSelectSubmit3 = (selects) => {// 1
    conditionRef.current.assetStatus = selects[0].id
    setIsOpen3(false)
    setName3(selects[0].name)
    handleSearch(true)
  }

  const clearSelectedItem1 = () => {
    setIsOpen1(false)
    conditionRef.current.manufacturerId = undefined
    conditionRef.current.productName = undefined
    setName1(NAME1)
    handleSearch(true)
  }
  const clearSelectedItem2 = () => {
    setIsOpen2(false)
    conditionRef.current.deviceType = undefined
    setName2(NAME2)
    handleSearch(true)
  }
  const clearSelectedItem3 = () => {
    setIsOpen3(false)
    conditionRef.current.assetStatus = undefined
    setName3(NAME3)
    handleSearch(true)
  }

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        height: 100,
        backgroundColor: colors.headerBg,
        borderBottomWidth: 0,
        elevation: 0
      },
      headerTitle: () => <HeaderTool
        title='资产'
        name1={name1}
        name2={name2}
        name3={name3}
        isOpen1={isOpen1}
        isOpen2={isOpen2}
        isOpen3={isOpen3}
        handleClickMenu1={handleClickMenu1}
        handleClickMenu2={handleClickMenu2}
        handleClickMenu3={handleClickMenu3}
        pathName='search'
        from='zichan'
      />
    });
  }, [navigation, name1, name2, name3, isOpen1, isOpen2, isOpen3]);


  return (
    <>
      <View style={{
        backgroundColor: colors.bg1,
        flex: 1
      }}>
        <AnimatedView
          name={name1}
          label='name'
          value='id'
          children='list'
          options={cascade1}
          isOpen={isOpen1}
          handSelectSubmit={handSelectSubmit1}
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
          fadeAnim={fadeAnim}
          clearSelectedItem={clearSelectedItem3}
        />


        <View style={[{ width: '100%' }]}>
          <FlatList
            showsVerticalScrollIndicator={false}
            onEndReached={onEndReached}
            ListEmptyComponent={<Empty />}
            onEndReachedThreshold={0.08}
            data={data}
            renderItem={zcRenderItem}
            keyExtractor={item => item.id}
            ListFooterComponent={renderFooter}
            refreshControl={
              <RefreshControl
                title="正在加载中……"
                color="#ccc"
                refreshing={isrefresh}
                onRefresh={() => {
                  handleSearch(true)
                }}
              />
            }
          />
        </View>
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