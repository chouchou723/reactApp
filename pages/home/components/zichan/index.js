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
import { getFetch, LoadingUtil } from '../../../../utils'
import HeaderTool from '../../../components/HeaderTool';
import colors from '../../../config/colors'
import Empty from '../../../components/Empty';
import zcRenderItem from '../../../components/RenderItems/zcRenderItem';
import AnimatedViewFilter from './AnimatedViewFilter';
import RenderFooter from '../../../components/RenderFooter'
import WaterMarkView from '../../../components/WaterMarkView'
import commonSty from '../../../config/commonSty';
import RNCascader from '../../../components/RNCascader';
import HeaderTitleRadio from '../../../components/Header/HeaderTitleRadio'

const HeaderTitleProps = ({
  closeModal,
  setState,
  state,
  filterNum,
  isOpen,
  handleClickMenu
}) => {

  return (
    <>
      {[
        { name: '自动发现', id: 1 },
        { name: '手动创建', id: 0 }
      ].map(({ name, id }) =>
        <TouchableOpacity key={id} onPress={() => {
          closeModal()
          if (id === state) {
            setState(undefined)
          } else {
            setState(id)
          }
        }}>
          <View>
            <Text
              style={[state === id ? commonSty.selectFilterText : commonSty.noselectFilterText]}>
              {name}
            </Text>
          </View>
        </TouchableOpacity>
      )}

      <RNCascader
        filterNum={filterNum}
        name={'筛选'}
        isOpen={isOpen}
        handleClickMenu={handleClickMenu}
      />

    </>
  )
}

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
  const [isOpen, setIsOpen] = useState(false)
  const [filterNum, setFilterNum] = useState(0)
  const [cascade1, setCascade1] = useState([])
  const [cascade2, setCascade2] = useState([])

  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)
  const [createType, setCreateType] = useState(undefined)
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

      LoadingUtil.showLoading()
      const res = await getFetch(url, navigation)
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
  }, [createType, isOpen, filterNum]);


  return (
    <WaterMarkView>
      <View style={{
        backgroundColor: colors.bg1,
        flex: 1
      }}>
        <AnimatedViewFilter
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          label='label'
          value='value'
          children='children'
          cascade1={cascade1}
          cascade3={cascade2}
          fadeAnim={fadeAnim}
          handleSubmitSearch={handleSubmitSearch}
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
    </WaterMarkView>
  );
}