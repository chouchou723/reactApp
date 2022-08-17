import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Animated,
  RefreshControl,
  StyleSheet
} from 'react-native';
import { Text } from '@rneui/themed';
import { fetchApi, LoadingUtil, getList } from '@utils'
import { HeaderTool, HeaderTitleRadio } from '@components/Header';
import { colors, commonSty } from '@config'
import AnimatedViewFilter from './AnimatedViewFilter';
import { RenderFooter, ZcRenderItem } from '@components/RenderItems'
import { WaterMarkViewCom, Empty } from '@components'
import { useBackActionHooks, useBackCloseOpen, useFetchHooks, useBottomAnimatedHooks } from '@usehooks';
import { getFontDp, getHeightDp, getWidthDp } from '@size';
import { DynamicValue, useDarkMode } from 'react-native-dynamic';
import Count from '@/components/Count';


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
  const isDarkMode = useDarkMode()

  const conditionRef = useRef({
    manufacturer: undefined,
    deviceType: undefined,
    assetStatus: undefined
  })

  const scrollRef = useRef(null)
  const baseRef = useRef(null)

  const [isrefresh, setIsrefresh] = useState(false)
  const { compositeAnim, TabBarIcon } = useBottomAnimatedHooks(1)

  const clearState = () => {
    setFilterNum(0)
    setCreateType(undefined)
    conditionRef.current = {
      manufacturer: undefined,
      deviceType: undefined,
      assetStatus: undefined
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

  const list2 = useFetchHooks(`/assetManagement/queryDeviceClassifyByRole`, { data: [] })
  const deviceClassCascade = getList(list2?.data)

  const list3 = useFetchHooks(`/dataCenter/queryDataCenterTreeByRole`, [])
  const dataCenterTreeCascade = getList(list3, [], 'dc')

  // const handleSearchRefresh = (init) => {//手动刷新用
  //   const getData = async () => {
  //     const { manufacturer, deviceType, assetStatus, location } = conditionRef.current

  //     const [{ id: manufacturerId }, { name: productName }] = manufacturer || [{ id: undefined }, { name: undefined }]

  //     const [{ id: gid }, { id: fid }, { id: pid }] = location || [{ id: undefined }, { id: undefined }, { id: undefined }]

  //     let url = `/assetManagement/queryAssetsByCondition?page=${init ? 1 : page}`

  //     if (createType !== undefined) {
  //       url += `&createType=${createType}`
  //     }
  //     if (manufacturerId !== undefined) {
  //       url += `&manufacturerId=${manufacturerId}`
  //     }
  //     if (productName !== undefined) {
  //       url += `&productName=${productName}`
  //     }
  //     if (assetStatus !== undefined) {
  //       url += `&assetStatus=${assetStatus}`
  //     }
  //     if (gid !== undefined) {
  //       url += `&gid=${gid}`
  //     }
  //     if (fid !== undefined) {
  //       url += `&fid=${fid}`
  //     }
  //     if (pid !== undefined) {
  //       url += `&pid=${pid}`
  //     }
  //     if (deviceType !== undefined) {
  //       const deviceTypeList = deviceType.filter(item => item?.name)
  //       if (deviceTypeList.length > 0) {
  //         url += `&deviceType=${deviceTypeList.map(item => item.id).join('-')}`
  //       }
  //     }
  //     console.log('url', url)
  //     LoadingUtil.showLoading('资产更新中...')
  //     const res = await fetchApi({ url })
  //     setTimeout(() => {
  //       setCount(res.count)
  //       setData(init ? res.data : [...data, ...res.data])
  //       setShowFoot(0)
  //       setPage(init ? 1 : page)
  //       LoadingUtil.dismissLoading();
  //     }, 1000);

  //     setIsrefresh(false)
  //   }
  //   getData()
  // }


  const handleSearch = (init, isSetTimeout = false) => {
    const getData = async () => {

      const { manufacturer, deviceType, assetStatus, location } = conditionRef.current

      const [{ id: manufacturerId }, { name: productName }] = manufacturer || [{ id: undefined }, { name: undefined }]

      const [{ id: gid }, { id: fid }, { id: pid }] = location || [{ id: undefined }, { id: undefined }, { id: undefined }]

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
      console.log('url', url)
      LoadingUtil.showLoading('资产更新中...')
      const res = await fetchApi({ url })


      if (isSetTimeout) {

        setTimeout(() => {
          setCount(res.count)
          setData(init ? res.data : [...data, ...res.data])
          setShowFoot(0)
          setPage(init ? 1 : page)
        }, 1000);

      } else {

        setCount(res.count)
        setData(init ? res.data : [...data, ...res.data])
        setShowFoot(0)
        setPage(init ? 1 : page)

      }

      setIsrefresh(false)
      LoadingUtil.dismissLoading();
    }
    getData()
    if (init && scrollRef?.current?.scrollToOffset) {
      scrollRef.current.scrollToOffset({ offset: 0 })
    }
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

  const handleSubmitSearch = () => {

    const [{ id: id }, { name: name }] = conditionRef.current.manufacturer || [{ id: undefined }, { name: undefined }]
    const [{ id: gid }, { id: fid }, { id: pid }] = conditionRef.current.location || [{ id: undefined }, { id: undefined }, { id: undefined }]
    const num =
      + !!(conditionRef.current.deviceType.filter(it => it?.name).length > 0)
      + !!(conditionRef.current.assetStatus)
      + !!(id || name) + !!(gid || fid || pid)

    setIsOpen(false)
    setFilterNum(num)
    handleSearch(true)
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
        elevation: 0, // remove shadow on Android
        shadowOpacity: 0, // remove shadow on iOS
      },
      headerTitle: () => <HeaderTool
        title='资产'

        pathName='search'
        from='zichan'
      />
    });
  }, [
    // createType,
    // isOpen,
    // filterNum,
    // compositeAnim
  ]);


  return (
    <WaterMarkViewCom>
      <View style={styles.container}>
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
        <AnimatedViewFilter
          ref={baseRef}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          manufacturerCascade={manufacturerCascade}
          dataCenterTreeCascade={dataCenterTreeCascade}
          deviceClassCascade={deviceClassCascade}
          fadeAnim={fadeAnim}
          handleSubmitSearch={handleSubmitSearch}
          conditions={conditionRef.current}
        />

        {data.length === 0 ? (<Empty otherHeight={45} />) : (<FlatList
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          onEndReached={onEndReached}
          // ListEmptyComponent={<Empty />}
          ListHeaderComponent={<Count count={count} />}
          onEndReachedThreshold={0.08}
          data={data}
          renderItem={({ item, index }, isDark = isDarkMode,) => ZcRenderItem(item, isDark, index)}
          keyExtractor={item => item.id}
          ListFooterComponent={<RenderFooter showFoot={showFoot} />}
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
        />)}

      </View>
      {isOpen ? (null) : (<TouchableOpacity
        activeOpacity={0.6}
        onPressIn={() => navigation.navigate('zichan_add')}
      >
        <View
          style={styles.view}>
          <Text style={styles.text}>+</Text>
        </View>
      </TouchableOpacity>)}

    </WaterMarkViewCom>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  view: {
    position: 'absolute',
    bottom: getWidthDp(30),
    right: getWidthDp(30),
    width: getWidthDp(100),
    height: getWidthDp(100),

    backgroundColor: colors.blue,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
  },
  text: {
    color: colors.pwhite,
    fontSize: getFontDp(60),
    marginTop: -getHeightDp(5),

  }

})