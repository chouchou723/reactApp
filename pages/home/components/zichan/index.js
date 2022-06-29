import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  TouchableHighlight,
  Animated,
  RefreshControl
} from 'react-native';
import { Text } from 'react-native-elements';
import { fetchApi, LoadingUtil } from '@utils'
import { HeaderTool, HeaderTitleRadio } from '@components/Header';
import { colors, commonSty } from '@config'
import AnimatedViewFilter from './AnimatedViewFilter';
import { RenderFooter, ZcRenderItem } from '@components/RenderItems'
import { WaterMarkViewCom, Empty } from '@components'
import { useBackActionHooks, useBackCloseOpen, useFetchHooks, useBottomAnimatedHooks } from '@usehooks';
import { getFontDp, getHeightDp, getWidthDp } from '@size';

const getList = (arr, arrList = []) => {
  if (Array.isArray(arr) && arr.length > 0) {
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
  }
  return arrList
}

export default (props) => {
  const { navigation } = props
  const opt = props?.route?.params?.opt //详情处理跳转刷新页面
  const [isOpen, setIsOpen] = useState(false)
  const [filterNum, setFilterNum] = useState(0)

  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)
  const [createType, setCreateType] = useState(undefined)
  const fadeAnim = useRef(new Animated.Value(0)).current;


  const conditionRef = useRef({})
  const scrollRef = useRef(null)
  const baseRef = useRef(null)

  const [isrefresh, setIsrefresh] = useState(false)
  const { compositeAnim, TabBarIcon } = useBottomAnimatedHooks(1)

  const clearState = () => {
    setFilterNum(0)
    // setIsOpen(false)
    setCreateType(undefined)
    conditionRef.current = {}
    if (baseRef?.current?.handleReset) {
      baseRef?.current.handleReset()
    }
    if (scrollRef?.current?.scrollToOffset) {
      scrollRef.current.scrollToOffset({ offset: 0 })
    }
    setIsOpen(false);

    handleSearch(true);
  }
  useBackCloseOpen(isOpen, setIsOpen)
  useBackActionHooks(navigation, clearState)

  const list1 = useFetchHooks(`/assetManagement/queryManufacturerTree`, [])
  const cascade1 = getList(list1)

  const list2 = useFetchHooks(`/assetManagement/queryDeviceClassifyByRole`, { data: [] })
  const cascade2 = getList(list2?.data)

  const handleSearch = (init) => {

    const getData = async () => {

      const { manufacturerId, productName, deviceType, assetStatus } = conditionRef.current

      let url = `/assetManagement/queryAssetsByCondition?page=${init ? 1 : page}`

      if (createType !== undefined) {
        url += `&createType=${createType}`
      }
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
      console.log('url', url)
      LoadingUtil.showLoading('资产更新中...')
      const res = await fetchApi({ url })
      LoadingUtil.dismissLoading();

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
        console.log(page, 'page')

        handleSearch(true)
      }
    }
  }, [opt])

  useEffect(() => {
    handleSearch(true)
  }, [createType])

  useEffect(() => {
    if (page > 1) {
      handleSearch(false)
    }
  }, [page])

  const onEndReached = () => {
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

  const handleSubmitSearch = (conditions) => {
    console.log('conditions', conditions)
    conditionRef.current = conditions
    const num = !!(conditionRef.current.manufacturerId || conditionRef.current.productName)
      + !!(conditionRef.current.deviceType) + !!(conditionRef.current.assetStatus)

    setIsOpen(false)
    handleSearch(true)
    setFilterNum(num)
  }

  const handleClickMenu = () => {
    setTimeout(() => {
      setIsOpen(!isOpen)
    }, 0)
  }

  React.useLayoutEffect(() => {
    navigation.setOptions({
    //   tabBarIcon: props => <TabBarIcon {...props} />,
      headerStyle: commonSty.headerStyle,
      headerTitle: () => <HeaderTool
        title='资产'
        HeaderTitleProps={
          <HeaderTitleRadio
            data={[
              { name: '全部', id: undefined },
              { name: '自动发现', id: 1 },
              { name: '手动创建', id: 0 }
            ]}
            closeModal={() => setIsOpen(false)}
            setState={setCreateType}
            state={createType}
            filterNum={filterNum}
            isOpen={isOpen}
            handleClickMenu={handleClickMenu}
          />
        }
        pathName='search'
        from='zichan'
      />
    });
  }, [
    createType,
    isOpen,
    filterNum,
    compositeAnim
  ]);


  return (
    <WaterMarkViewCom>
      <View style={{
        backgroundColor: colors.bg1,
        flex: 1
      }}>
        <AnimatedViewFilter
          ref={baseRef}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          label='label'
          value='value'
          children='children'
          cascade1={cascade1}
          cascade2={cascade2}
          fadeAnim={fadeAnim}
          handleSubmitSearch={handleSubmitSearch}
        />

        <View style={[{ width: '100%' }]}>
          <FlatList
            ref={scrollRef}
            showsVerticalScrollIndicator={false}
            onEndReached={onEndReached}
            ListEmptyComponent={<Empty />}
            onEndReachedThreshold={0.08}
            data={data}
            renderItem={ZcRenderItem}
            keyExtractor={item => item.id}
            ListFooterComponent={<RenderFooter showFoot={showFoot} />}
            refreshControl={
              <RefreshControl
                title="正在加载中……"
                colors={[colors.blue200, colors.blue]}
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
        activeOpacity={0.6}
        underlayColor={colors.bg1}
        onPressIn={() => navigation.navigate('zichan_add')}
      >
        <View
          style={{
            position: 'absolute',
            bottom: getWidthDp(30),
            right: getWidthDp(30),
            width: getWidthDp(100),
            height: getWidthDp(100),

            backgroundColor: colors.blue,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 25,
          }}>
          <Text style={{ color: 'white', fontSize: getFontDp(60), marginTop: -getHeightDp(5) }}>+</Text>
        </View>
      </TouchableHighlight>
    </WaterMarkViewCom>
  );
}