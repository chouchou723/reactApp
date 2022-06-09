import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  Animated,
  RefreshControl,
  BackHandler
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getFetch, LoadingUtil } from '../../../../utils'
import HeaderTool from '../../../components/HeaderTool';
import AnimatedViewFilter from './AnimatedViewFilter';
import colors from '../../../config/colors';
import Empty from '../../../components/Empty';
import gjRenderItem from '../../../components/RenderItems/gjRenderItem';
import commonSty from '../../../config/commonSty';
import RenderFooter from '../../../components/RenderFooter';
import WaterMarkView from '../../../components/WaterMarkView'
import HeaderTitleRadio from '../../../components/Header/HeaderTitleRadio'
import useBackActionHooks from '../../../usehooks/useBackActionHooks';
import useBackCloseOpen from '../../../usehooks/useBackCloseOpen';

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
  const { navigation } = props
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

  const clearState = () => {
    if (baseRef?.current?.handleReset) {
      baseRef?.current.handleReset()
    }
    if (scrollRef?.current?.scrollToOffset) {
      scrollRef.current.scrollToOffset({ offset: 0 })
    }
    conditionsRef.current = {}
    setFilterNum(0)
    // setIsOpen(false)
    setState('untreated')
  }
  useBackCloseOpen(isOpen, setIsOpen)
  useBackActionHooks(navigation, clearState)

  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch('/assetManagement/queryDeviceCabinetClassify', navigation)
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
    console.log('url==============', url)
    LoadingUtil.showLoading()
    const res = await getFetch(url, navigation)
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

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: commonSty.headerStyle,
      // tabBarStyle: {
      //   backgroundColor: isOpen ? colors.grey4 : 'white'
      // },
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
  }, [isOpen, state, filterNum]);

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
    <WaterMarkView>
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
            renderItem={gjRenderItem}
            keyExtractor={item => item.id}
            ListFooterComponent={<RenderFooter showFoot={showFoot} />}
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
      </View >
    </WaterMarkView>

  );
}

