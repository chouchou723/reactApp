import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  Animated,
  RefreshControl,
  StyleSheet
} from 'react-native';
import { fetchApi, LoadingUtil } from '@utils'
import { colors, commonSty } from '@config'
import { WaterMarkViewCom, Empty } from '@components'
import AnimatedViewFilter from './AnimatedViewFilter'
import { RenderFooter, EnergyRenderItem } from '@components/RenderItems'
import { HeaderTitleRadio, HeaderTool } from '@components/Header'
import { useBackActionHooks, useBackCloseOpen, useFetchHooks, useBottomAnimatedHooks } from '@usehooks'
import { DynamicValue, useDarkMode } from 'react-native-dynamic';
import { getHeightDp } from '@size';
import Count from '@/components/Count';
const getList = (arr = [], arrList = [], type = '') => {

  let curArr = arr
  if (type === 'dc') {
    curArr = arr[0]?.children || []
  }
  if (!Array.isArray(curArr)) {
    return []
  }
  curArr.map(item => {
    const obj = {}
    obj.name = item.label
    obj.id = item.id
    arrList.push(obj)
    if (item?.children) {
      obj.list = []
      getList(item.children, obj.list)
    }
  })
  return arrList
}

export default ({ navigation }) => {
  const [searchResult, setSearchResult] = useState({
    count: 0,
    page: 1,
    data: [],
    code: 0,
    //网络请求状态
    showFoot: 0, // 控制foot， 0：隐藏footer  1：已加载完成,没有更多数据   2 ：显示加载中
  })

  const isDarkMode = useDarkMode()

  const conditionRef = useRef({
    manufacturer: undefined,
    location: undefined,
    deviceType: undefined,
    monitState: undefined,
    powerState: undefined,
    monitorStatus: undefined
  })

  const scrollRef = useRef(null)
  const baseRef = useRef(null)
  const [isrefresh, setIsrefresh] = useState(false)
  const [state, setstate] = useState(undefined)
  const [isOpen, setIsOpen] = useState(false)
  const [filterNum, setFilterNum] = useState(0)

  const [sorteItem, setSorteItem] = useState({
    sortField: undefined,
    sortType: undefined
  })

  // const { compositeAnim, TabBarIcon } = useBottomAnimatedHooks(2)

  const clearState = () => {
    setFilterNum(0)
    setSearchResult({
      count: 0,
      page: 1,
      data: [],
      code: 0,
      //网络请求状态
      showFoot: 0, // 控制foot， 0：隐藏footer  1：已加载完成,没有更多数据   2 ：显示加载中
    })
    setstate(undefined)
    conditionRef.current = {
      manufacturer: undefined,
      location: undefined,
      deviceType: undefined,
      monitState: undefined,
      powerState: undefined,
      monitorStatus: undefined
    }
    if (baseRef?.current?.handleReset) {
      baseRef?.current.handleReset()
    }
    // if (scrollRef?.current?.scrollToOffset) {
    //   scrollRef.current.scrollToOffset({ offset: 0 })
    // }
    setIsOpen(false);
    handleSearch(true);
  }
  useBackCloseOpen(isOpen, setIsOpen)
  useBackActionHooks(navigation, clearState)


  const list1 = useFetchHooks(`/assetManagement/queryManufacturerTree`, [])
  const manufacturerCascade = getList(list1)

  const list2 = useFetchHooks(`/dataCenter/queryDataCenterTreeByRole`, [])
  const dataCenterTreeCascade = getList(list2, [], 'dc')

  const list3 = useFetchHooks(`/assetManagement/queryDeviceClassifyByRole`, { data: [] })
  const deviceClassCascade = getList(list3?.data)

  const handleSearch = (init, isSetTimeout = false) => {
    const getData = async () => {

      let url = `/energy/analysis/statDeviceEnergyInfoList?page=${init ? 1 : searchResult.page}`
      const {
        manufacturer,
        location,
        deviceType,
        monitState,
        powerState,
        monitorStatus
      } = conditionRef.current
      const [
        { id: manufacturerId },
        { name: productName }
      ] = manufacturer || [{ id: undefined }, { name: undefined }]
      const [
        { id: gid },
        { id: fid },
        { id: pid }
      ] = location || [{ id: undefined }, { id: undefined }, { id: undefined }]

      if (manufacturerId !== undefined) {
        url += `&manufacturerId=${manufacturerId}`
      }
      // if (state !== undefined) {
      //   url += `&state=${state}`
      // }
      if (productName !== undefined) {
        url += `&productName=${productName}`
      }
      if (monitState !== undefined) {
        url += `&monitState=${monitState}`
      }
      if (powerState !== undefined) {
        url += `&powerState=${powerState}`
      }
      if (monitorStatus !== undefined) {
        url += `&monitorStatus=${monitorStatus}`
      }

      if (sorteItem.sortType) {
        url += `&sortField=${sorteItem.sortField}`
        url += `&sortType=${sorteItem.sortType}`
      }


      if (gid !== undefined) {
        url += `&gid=${gid}`
      }
      if (fid !== undefined) {
        url += `&fid=${fid}`
      }
      if (pid !== undefined) {
        url += `&pid=${pid}`
      }
      if (deviceType !== undefined) {
        const deviceTypeList = deviceType.filter(item => item?.name)
        if (deviceTypeList.length > 0) {
          url += `&deviceType=${deviceTypeList.map(item => item.id).join('-')}`
        }
      }

      LoadingUtil.showLoading('监测更新中...')
      const res = await fetchApi({ url })

      LoadingUtil.dismissLoading();

      if (isSetTimeout) {
        setTimeout(() => {
          setSearchResult({
            ...res.data,
            data: init ? res.data.data : [...searchResult.data, ...res.data.data],// 其他条件变化触发第一页更新
            showFoot: 0,
            pageNum: init ? 1 : searchResult.pageNum
          })
        }, 1000);
      } else {
        setSearchResult({
          ...res.data,
          data: init ? res.data.data : [...searchResult.data, ...res.data.data],// 其他条件变化触发第一页更新
          showFoot: 0,
          pageNum: init ? 1 : searchResult.pageNum
        })
      }

      setIsrefresh(false)
    }

    getData();
    if (init && scrollRef?.current?.scrollToOffset) {
      scrollRef.current.scrollToOffset({ offset: 0 })
    }
  }

  useEffect(() => {

    if (searchResult.pageNum > 1) {
      handleSearch(false)
    }
  }, [searchResult.pageNum])

  useEffect(() => {
    handleSearch(true)
  }, [sorteItem.sortField, sorteItem.sortType])

  const onEndReached = () => {

    //如果是正在加载中或没有更多数据了，则返回
    if (searchResult.showFoot != 0) {
      return;
    }
    //如果当前页大于或等于总页数，那就是到最后一页了，返回
    if (searchResult.pageNum >= Math.ceil(searchResult.total / 10)) {
      setSearchResult({ ...searchResult, showFoot: 1 })
    } else {
      const pageNum = searchResult.pageNum + 1
      setSearchResult({ ...searchResult, pageNum: pageNum, showFoot: 2 })
    }
  }

  const handleClickMenu = () => {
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
        title='能耗'
        pathName='search'
        from='energy'
      />
    });
  }, [
    // state,
    // isOpen,
    // filterNum,
    // compositeAnim
  ]);

  const handleSubmitSearch = () => {

    const [{ id: id }, { name: name }] = conditionRef.current.manufacturer || [{ id: undefined }, { name: undefined }]
    const [{ id: gid }, { id: fid }, { id: pid }] = conditionRef.current.location || [{ id: undefined }, { id: undefined }, { id: undefined }]
    const num =
      !!(id || name) + !!(gid || fid || pid)
      + !!(conditionRef.current.deviceType.filter(it => it?.name).length > 0)
      + !!(conditionRef.current.monitState !== undefined)
      + !!(conditionRef.current.powerState)
      + !!(conditionRef.current.monitorStatus !== undefined)

    setIsOpen(false)
    handleSearch(true)
    setFilterNum(num)
  }

  return (
    <WaterMarkViewCom>
      <View style={styles.container}>
        <HeaderTitleRadio
          data={[
            { name: '全部', id: undefined },
            { name: '温度', id: 'CURR_TEMP', isSort: true, sortField: 'CURR_TEMP' },
            { name: '功耗', id: 'CURR_PC', isSort: true, sortField: 'CURR_PC' }
          ]}
          closeModal={() => setIsOpen(false)}
          setState={setstate}
          state={state}
          filterNum={filterNum}
          isOpen={isOpen}
          handleClickMenu={handleClickMenu}
          sorteItem={sorteItem}
          setSorteItem={setSorteItem}
        />
        <AnimatedViewFilter
          ref={baseRef}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          deviceClassCascade={deviceClassCascade}
          manufacturerCascade={manufacturerCascade}
          dataCenterTreeCascade={dataCenterTreeCascade}
          handleSubmitSearch={handleSubmitSearch}
          conditions={conditionRef.current}
        />

        <View style={[
          { width: '100%' }
        ]}>
          {searchResult.data.length === 0 ? (<Empty otherHeight={45} />) : (
            <FlatList
              ref={scrollRef}
              showsVerticalScrollIndicator={false}
              onEndReached={onEndReached}
              onEndReachedThreshold={0.08}
              ListHeaderComponent={<Count count={searchResult.total} />}
              data={searchResult.data || []}
              renderItem={({ item, index }, isDark = isDarkMode) => EnergyRenderItem(item, isDark, index)}
              ListFooterComponent={<RenderFooter showFoot={searchResult.showFoot} type='bottom' />}
              refreshControl={
                <RefreshControl
                  title="正在加载中……"
                  colors={[colors.blue200, colors.blue]}
                  refreshing={isrefresh}
                  onRefresh={() => {
                    handleSearch(true, true)
                  }}
                />
              }
            />
          )}


        </View>
      </View>
    </WaterMarkViewCom >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
})