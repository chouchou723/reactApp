import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Animated,
  RefreshControl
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
  const [cascade2, setCascade2] = useState([
    {
      "name": "正常",
      "id": 1
    },
    {
      "name": "异常",
      "id": 0
    }
  ])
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

  useFocusEffect(
    useCallback(() => {
      return () => {
        setIsOpen1(false)
        setIsOpen2(false)
        setIsOpen3(false)
        // setCondition1([])
        // setCondition2([])
        // setCondition3([])
        // setName1(NAME1)
        // setName2(NAME2)
        // setName3(NAME3)
      };
    }, [])
  )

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

      let url = `/assetManagement/queryAssetsByCondition?page=${searchResult.page}&incorporateManagementStatus=1`

      const { manufacturerId, productName, healthStatus, gid, fid, pid } = conditionRef.current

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
    handleSearch(false)
  }, [searchResult.page])


  const onEndReached = (num) => {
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

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        height: 100,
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
      />
    });
  }, [name1, name2, name3, isOpen1, isOpen2, isOpen3]);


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

  const handSelectSubmit2 = (selects) => {
    setIsOpen2(false)
    conditionRef.current.healthStatus = selects[0].id
    setName2(selects[0].name)
    handleSearch(true)
  }

  const handSelectSubmit3 = (selects) => {
    const [{ id: gid }, { id: fid }, { id: pid }] = selects
    conditionRef.current.gid = gid
    conditionRef.current.fid = fid
    conditionRef.current.fid = pid
    setIsOpen3(false)
    setName3(selects[selects.length - 1].name)
    handleSearch(true)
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

  const clearSelectedItem1 = () => {
    setIsOpen1(false)
    conditionRef.current.manufacturerId = undefined
    conditionRef.current.productName = undefined
    setName1(NAME1)
    handleSearch(true)
  }
  const clearSelectedItem2 = () => {
    setIsOpen2(false)
    conditionRef.current.healthStatus = undefined
    setName2(NAME2)
    handleSearch(true)
  }
  const clearSelectedItem3 = () => {
    setIsOpen3(false)
    conditionRef.current.gid = undefined
    conditionRef.current.fid = undefined
    conditionRef.current.fid = undefined
    setName3(NAME3)
    handleSearch(true)
  }

  return (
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