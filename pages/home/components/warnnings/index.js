import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  Animated,
  RefreshControl,
  Easing
} from 'react-native';
import { fetchApi, LoadingUtil } from '@utils'
import { HeaderTool, HeaderTitleRadio } from '@components/Header';
import AnimatedViewFilter from './AnimatedViewFilter';
import { colors, commonSty } from '@config';
import { Empty, WaterMarkViewCom } from '@components';
import { GjRenderItem, RenderFooter } from '@components/RenderItems';
import { useBackActionHooks, useBackCloseOpen } from '@usehooks';
import Icon from 'react-native-vector-icons/Ionicons';
import TabBarIcon from '../component/TabBarIcon';
const getList = (arr, arrList = []) => {
  arr.map(item => {
    const obj = {}
    obj.name = item.label
    obj.id = item.globeId
    arrList.push(obj)
    if (item.children) {
      obj.list = []
      getList(item.children, obj.list)
    }
  })
  return arrList
}

export default (props) => {
  const { navigation, route } = props
  const opt = props?.route?.params?.opt //详情处理跳转刷新页面
  const [warnList, setWarnList] = useState([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)

  const conditionsRef = useRef({})
  const [state, setState] = useState('untreated')
  const [isOpen, setIsOpen] = useState(false)

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [isrefresh, setIsrefresh] = useState(false)
  const [filterNum, setFilterNum] = useState(0)
  const scrollRef = useRef(null)
  const baseRef = useRef(null)



  let compositeAnim = new Animated.Value(0);


  const animatedStyles = [{ translateY: compositeAnim }]


  const clearState = () => {
    if (baseRef?.current?.handleReset) {
      baseRef?.current.handleReset()
    }
    if (scrollRef?.current?.scrollToOffset) {
      scrollRef.current.scrollToOffset({ offset: 0 })
    }
    conditionsRef.current = {}
    setFilterNum(0)
    setState('untreated')
  }
  useBackCloseOpen(isOpen, setIsOpen)
  useBackActionHooks(navigation, clearState)
  useEffect(() => {
    const getApi = async () => {
      const res = await fetchApi({ url: '/assetManagement/queryDeviceCabinetClassify' })
      setWarnList(res)
    }
    getApi()
  }, [])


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


  const handleSearch = async (init) => {

    const { startDate, endDate, warnType, deviceType } = conditionsRef.current
    let url = `/warning/queryAllWarning?page=${init ? 1 : page}`
    if (state) {
      url += `&state=${state}`
    }
    if (startDate && endDate) {
      url += `&startTime=${startDate}&endTime=${endDate}`
    }
    if (warnType) {
      url += `&severity=${warnType}`
    }
    if (Array.isArray(deviceType) && deviceType[0]) {
      url += `&type=${deviceType[0].id}`
    }
    if (Array.isArray(deviceType) && deviceType[deviceType.length - 1]) {
      url += `&deviceType=${deviceType[deviceType.length - 1].id}`
    }

    LoadingUtil.showLoading('告警获取中...')
    const res = await fetchApi({ url })
    LoadingUtil.dismissLoading();

    setCount(res.count)
    setData(init ? res.data : [...data, ...res.data])
    setShowFoot(0)
    setPage(init ? 1 : page)
    setIsrefresh(false)
  }

  useEffect(() => {
    handleSearch(true)
  }, [state])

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
    if (page > 1) {
      handleSearch(false)
    }
  }, [page])


  const handleClickMenu4 = () => {
    setTimeout(() => {
      setIsOpen(!isOpen)
    }, 0)
  }


  const run = () => {
    Animated.sequence([
      Animated.timing(compositeAnim, {
        toValue: -10,
        easing: Easing.linear,
        useNativeDriver: true
      }),

      Animated.timing(compositeAnim, {
        toValue: 0,
        easing: Easing.elastic(2),
        useNativeDriver: true
      }),
    ]).start();
  }

  useEffect(() => {// 第一次执行TODO
    run()
  }, [])

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', (e) => {
      run()
    });

    return unsubscribe;
  }, [navigation, compositeAnim])



  React.useLayoutEffect(() => {
    navigation.setOptions({
      tabBarIcon: ({ color, size, focused }) => <Animated.View style={animatedStyles} >
        <Icon name="notifications-sharp" size={size} color={color} />
      </Animated.View>,
      //  tabBarIcon: props => <TabBarIcon {...props} />,
      headerStyle: commonSty.headerStyle,
      headerTitle: () => <HeaderTool
        title='告警'
        pathName='search'
        from='gaojing'
        closeModal={() => setIsOpen(false)}
        HeaderTitleProps={<HeaderTitleRadio
          data={[
            { name: '待处理', id: 'untreated' },
            { name: '已处理', id: 'processed' },
            { name: '已屏蔽', id: 'masked' }]}
          closeModal={() => setIsOpen(false)}
          state={state}
          setState={setState}
          filterNum={filterNum}
          isOpen={isOpen}
          handleClickMenu={handleClickMenu4}
        />}
      />
    });
  }, [isOpen, state, filterNum, compositeAnim]);

  const handleSubmitSearch = (v2, v3, v4, v5) => {
    setFilterNum(!!v2 + !!v3 + !!v4 + !!v5)
    conditionsRef.current.warnType = v2
    conditionsRef.current.deviceType = v3
    conditionsRef.current.startDate = v4
    conditionsRef.current.endDate = v5
    setIsOpen(false)
    handleSearch(true)
  }

  const handleSubmitReset = () => {
    conditionsRef.current = {}
  }

  return (
    <WaterMarkViewCom>
      <View
        style={{
          backgroundColor: colors.bg1,
          flex: 1
        }}
      >
        <View>
          <AnimatedViewFilter
            ref={baseRef}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            fadeAnim={fadeAnim}
            options={getList(warnList)}
            handleSubmitSearch={handleSubmitSearch}
            handleSubmitReset={handleSubmitReset}
          />
        </View>
        <View>
          <FlatList
            ref={scrollRef}
            showsVerticalScrollIndicator={false}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.08}
            data={data}
            ListEmptyComponent={<Empty otherHeight={45} />}
            renderItem={GjRenderItem}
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
      </View >
    </WaterMarkViewCom>

  );
}

