import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  Animated,
  RefreshControl,
  StyleSheet
} from 'react-native';
import moment from 'moment'
import { fetchApi, LoadingUtil } from '@utils'
import { HeaderTool, HeaderTitleRadio } from '@components/Header';
import AnimatedViewFilter from './AnimatedViewFilter';
import { colors, commonSty } from '@config';
import { Empty, WaterMarkViewCom } from '@components';
import { GjRenderItem, RenderFooter } from '@components/RenderItems';
import { useBackActionHooks, useBackCloseOpen, useBottomAnimatedHooks } from '@usehooks';
import { useDarkMode } from 'react-native-dynamic';
import { getHeightDp } from '@size';
import Count from '@/components/Count';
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
  const opt = route?.params?.opt //详情处理跳转刷新页面
  const [warnList, setWarnList] = useState([])
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)

  const conditionsRef = useRef({
    warnLevel: undefined,
    deviceType: undefined,
    startDate: undefined,
    endDate: undefined
  })

  const [state, setState] = useState('untreated')
  const [isOpen, setIsOpen] = useState(false)

  const [isrefresh, setIsrefresh] = useState(false)
  const [filterNum, setFilterNum] = useState(0)
  const scrollRef = useRef(null)
  const baseRef = useRef(null)
  const isDarkMode = useDarkMode()

  const { compositeAnim, TabBarIcon } = useBottomAnimatedHooks(3)

  const clearState = () => {
    if (baseRef?.current?.handleReset) {
      baseRef?.current.handleReset()
    }
    // if (scrollRef?.current?.scrollToOffset) {
    //   scrollRef.current.scrollToOffset({ offset: 0 })
    // }
    conditionsRef.current = {
      warnLevel: undefined,
      deviceType: undefined,
      startDate: undefined,
      endDate: undefined
    }
    setFilterNum(0);
    setIsOpen(false);
    setState('untreated');
    handleSearch(true);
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
  // const handleSearchRefresh = async (init) => {

  //   const { startDate, endDate, warnLevel, deviceType } = conditionsRef.current

  //   let url = `/warning/queryAllWarning?page=${init ? 1 : page}`
  //   if (state) {
  //     url += `&state=${state}`
  //   }

  //   if (startDate) {
  //     url += `&startTime=${moment(startDate).format('YYYY-MM-DD')}`
  //   }
  //   if (endDate) {
  //     url += `&endTime=${moment(endDate).format('YYYY-MM-DD')}`
  //   }

  //   if (warnLevel) {
  //     url += `&severity=${warnLevel}`
  //   }
  //   if (Array.isArray(deviceType) && deviceType[0]) {
  //     url += `&type=${deviceType[0].id}`
  //   }

  //   if (Array.isArray(deviceType) && deviceType[deviceType.length - 1].id) {
  //     url += `&deviceType=${deviceType[deviceType.length - 1].id}`
  //   }

  //   LoadingUtil.showLoading('告警获取中...')
  //   const res = await fetchApi({ url })
  //   setTimeout(() => {
  //     setCount(res.count)
  //     setData(init ? res.data : [...data, ...res.data])
  //     setShowFoot(0)
  //     setPage(init ? 1 : page)
  //     LoadingUtil.dismissLoading();
  //   }, 1000);
  //   setIsrefresh(false);
  // }

  const handleSearch = async (init, isSetTimeout = false) => {

    const { startDate, endDate, warnLevel, deviceType } = conditionsRef.current

    let url = `/warning/queryAllWarning?page=${init ? 1 : page}`
    if (state) {
      url += `&state=${state}`
    }

    if (startDate) {
      url += `&startTime=${moment(startDate).format('YYYY-MM-DD')}`
    }
    if (endDate) {
      url += `&endTime=${moment(endDate).format('YYYY-MM-DD')}`
    }

    if (warnLevel) {
      url += `&severity=${warnLevel}`
    }
    if (Array.isArray(deviceType) && deviceType[0]) {
      url += `&type=${deviceType[0].id}`
    }

    if (Array.isArray(deviceType) && deviceType[deviceType.length - 1].id) {
      url += `&deviceType=${deviceType[deviceType.length - 1].id}`
    }

    LoadingUtil.showLoading('告警获取中...')
    const res = await fetchApi({ url })
    LoadingUtil.dismissLoading();

    if (isSetTimeout) {
      setTimeout(() => {
        setCount(res.count)
        setData(init ? res.data : [...data, ...res.data])
        setShowFoot(0)
        setPage(init ? 1 : page)

      }, 1000);
    }
    else {
      setCount(res.count)
      setData(init ? res.data : [...data, ...res.data])
      setShowFoot(0)
      setPage(init ? 1 : page)
    }

    LoadingUtil.dismissLoading();
    setIsrefresh(false);

    if (init && scrollRef?.current?.scrollToOffset) {
      scrollRef.current.scrollToOffset({ offset: 0 })
    }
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
      //   tabBarIcon: props => <TabBarIcon {...props} />,
      headerStyle: {
        height: getHeightDp(150),
        // backgroundColor: isDarkMode?colors.pblack:colors.pwhite,
        borderBottomWidth: 0,
        elevation: 0,
        shadowOpacity: 0, // remove shadow on iOS
      },
      headerTitle: () => <HeaderTool
        title='告警'
        pathName='search'
        from='gaojing'
        closeModal={() => setIsOpen(false)}
      />
    });
  }, [
    // isOpen, state, filterNum, compositeAnim
  ]);

  const handleSubmitSearch = () => {
    const num = !!conditionsRef.current.warnLevel
      + !!(conditionsRef.current.deviceType.filter(it => it?.name).length > 0)
      + !!conditionsRef.current.startDate
      + !!conditionsRef.current.endDate
    setFilterNum(num)
    setIsOpen(false)
    handleSearch(true)
  }

  return (
    <WaterMarkViewCom>
      <View style={styles.container}>
        <HeaderTitleRadio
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
        />
        <AnimatedViewFilter
          ref={baseRef}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          options={getList(warnList)}
          handleSubmitSearch={handleSubmitSearch}
          conditions={conditionsRef.current}
        />
        {data.length === 0 ? (<Empty otherHeight={45} />) : (
          <FlatList
            ref={scrollRef}
            showsVerticalScrollIndicator={false}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.08}
            data={data}
            ListHeaderComponent={<Count count={count} />}
            //   ListEmptyComponent={<Empty otherHeight={45} />}
            renderItem={({ item, index }, isDark = isDarkMode) => GjRenderItem(item, isDark, index)}
            keyExtractor={item => item.id}
            ListFooterComponent={<RenderFooter showFoot={showFoot} />}
            refreshControl={
              <RefreshControl
                title="正在加载中……"
                colors={[colors.blue200, colors.blue]}
                refreshing={isrefresh}
                onRefresh={() => {
                  handleSearchRefresh(true)
                }}
              />
            }
          />
        )}

      </View>
    </WaterMarkViewCom>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
})