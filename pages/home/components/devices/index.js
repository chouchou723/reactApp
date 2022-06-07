import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Animated,
  RefreshControl,
  TouchableOpacity
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Text } from 'react-native-elements';
import { getFetch, LoadingUtil } from '../../../../utils'
import colors from '../../../config/colors'
import { hdp, wdp } from '../../../../size';
import AnimatedView from '../../../components/AnimatedView';
import HeaderTool from '../../../components/HeaderTool';
import Empty from '../../../components/Empty';

import jcRenderItem from '../../../components/RenderItems/jcRenderItem';
import commonSty from '../../../config/commonSty';
import RNCascader from '../../../components/RNCascader';
import AnimatedViewFilter from './AnimatedViewFilter';


const NAME1 = '厂商型号'
const NAME2 = '健康状态'
const NAME3 = '上架位置'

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

const HeaderTitleProps = ({
  closeModal,
  setState,
  state,
  filterNum,
  isOpen,
  handleClickMenu
}) => {
  console.log('state===========', state)
  return (
    <>
      {[
        { name: '全部', id: 2 },
        { name: '正常', id: 1 },
        { name: '异常', id: 0 }
      ].map(({ name, id }) =>
        <TouchableOpacity key={id} onPress={() => {
          closeModal()
          if (id === state) {
            setState(null)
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


export default ({ navigation }) => {
  const [searchResult, setSearchResult] = useState({
    count: 0,
    page: 1,
    data: [],
    code: 0,
    //网络请求状态
    showFoot: 0, // 控制foot， 0：隐藏footer  1：已加载完成,没有更多数据   2 ：显示加载中
  })

  const [cascade1, setCascade1] = useState([])
  const [cascade3, setCascade3] = useState([])
  const [name1, setName1] = useState(NAME1)
  const [name2, setName2] = useState(NAME2)
  const [name3, setName3] = useState(NAME3)
  const [isOpen1, setIsOpen1] = useState(false)
  const [isOpen2, setIsOpen2] = useState(false)
  const [isOpen3, setIsOpen3] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const conditionRef = useRef({})

  const [isrefresh, setIsrefresh] = useState(false)
  const [healthStatus, setHealthStatus] = useState(undefined)
  const [isOpen, setIsOpen] = useState(false)
  const [filterNum, setFilterNum] = useState(0)

  // useFocusEffect(
  //   useCallback(() => {
  //     return () => {
  //       setIsOpen1(false)
  //       setIsOpen2(false)
  //       setIsOpen3(false)
  //       // setCondition1([])
  //       // setCondition2([])
  //       // setCondition3([])
  //       // setName1(NAME1)
  //       // setName2(NAME2)
  //       // setName3(NAME3)
  //     };
  //   }, [])
  // )

  useEffect(() => {
    const getApi1 = async () => {
      const res = await getFetch(`/assetManagement/queryManufacturerTree`, navigation)
      const cs = getList(res)
      setCascade1(cs)
    }

    const getApi3 = async () => {
      const res = await getFetch(`/dataCenter/queryDataCenterTreeByRole`, navigation)
      const cs = getList(res[0].children)
      setCascade3(cs)
    }
    getApi1()
    // getApi2()
    getApi3()
  }, [])

  const handleSearch = (init) => {
    const getData = async () => {

      let url = `/assetManagement/queryAssetsByCondition?page=${init ? 1 : searchResult.page}&incorporateManagementStatus=1`

      const { manufacturerId, productName, gid, fid, pid } = conditionRef.current

      if (manufacturerId !== undefined) {
        url += `&manufacturerId=${manufacturerId}`
      }
      if (healthStatus !== undefined) {
        url += `&healthStatus=${healthStatus}`
      }
      if (productName !== undefined) {
        url += `&productName=${productName}`
      }
      // location

      if (gid !== undefined) {
        url += `&gid=${gid}`
      }
      if (fid !== undefined) {
        url += `&fid=${fid}`
      }
      if (pid !== undefined) {
        url += `&pid=${pid}`
      }

      LoadingUtil.showLoading()
      const res = await getFetch(url, navigation)
      LoadingUtil.dismissLoading();

      setSearchResult({
        ...res,
        data: init ? res.data : [...searchResult.data, ...res.data],// 其他条件变化触发第一页更新
        showFoot: 0,
        page: init ? 1 : searchResult.page
      })
    }
    setIsrefresh(false)
    getData()
  }

  useEffect(() => {
    if (searchResult.page > 0) {
      handleSearch(false)
    }
  }, [searchResult.page])

  useEffect(() => {
    handleSearch(true)
  }, [healthStatus])

  const onEndReached = () => {
    //如果是正在加载中或没有更多数据了，则返回
    if (searchResult.showFoot != 0) {
      return;
    }
    //如果当前页大于或等于总页数，那就是到最后一页了，返回
    if (searchResult.page >= Math.ceil(searchResult.count / 10)) {
      setSearchResult({ ...searchResult, showFoot: 1 })
    } else {
      const page = searchResult.page + 1
      setSearchResult({ ...searchResult, page: page, showFoot: 2 })
    }
  }

  const renderFooter = () => {
    if (searchResult.showFoot === 1) {
      return (
        <View style={styles.footer}>
          <Text>没有更多数据了</Text>
        </View>
      );
    } else if (searchResult.showFoot === 2) {
      return (
        <View style={styles.footer}>
          <Text>正在加载更多数据...</Text>
        </View>
      );
    } else if (searchResult.showFoot === 0) {
      return (
        <View style={styles.footer}>
          <Text></Text>
        </View>
      );
    }
  }

  const handleClickMenu = () => {
    setTimeout(() => {
      setIsOpen(!isOpen)
    }, 0)
  }

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        height: 120,
        backgroundColor: colors.headerBg,
        borderBottomWidth: 0,
        elevation: 0
      },
      headerTitle: () => <HeaderTool
        title='监测'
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
        from='jiance'
        HeaderTitleProps={
          <HeaderTitleProps
            closeModal={() => setIsOpen(false)}
            setState={setHealthStatus}
            state={healthStatus}
            filterNum={filterNum}
            isOpen={isOpen}
            handleClickMenu={handleClickMenu}
          />
        }
      />
    });
  }, [healthStatus, isOpen, filterNum]);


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


  const handleSubmitSearch = (conditions) => {
    const num = !!(conditionRef.current.manufacturerId || conditionRef.current.productName)
      + !!(conditionRef.current.gid || conditionRef.current.fid || conditionRef.current.pid)
    setFilterNum(num)
    conditionRef.current = conditions
    setIsOpen(false)
    handleSearch(true)
  }

  const handleSubmitReset = () => {
    conditionRef.current.manufacturerId = undefined
    conditionRef.current.productName = undefined
    conditionRef.current.gid = undefined
    conditionRef.current.fid = undefined
    conditionRef.current.pid = undefined
  }

  return (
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
        cascade3={cascade3}
        fadeAnim={fadeAnim}
        handleSubmitSearch={handleSubmitSearch}
        handleSubmitReset={handleSubmitReset}
      />

      <View style={[
        { width: '100%', }
      ]}>

        <FlatList
          showsVerticalScrollIndicator={false}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.08}
          ListEmptyComponent={<Empty />}
          data={searchResult?.data}
          renderItem={jcRenderItem}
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
    </View >
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    height: hdp(20),
    justifyContent: 'center',
  },
});