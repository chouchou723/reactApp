import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Animated
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Text, Badge, Card, Overlay, dialog } from 'react-native-elements';
import { getFetch } from '../../../../utils'
import colors from '../../../config/colors'
import { hdp, wdp } from '../../../../size';
import RNCascader from '../../../components/RNCascader';
import AnimatedView from '../../../components/AnimatedView';
import RNSearchBar from '../../../components/SearchBar'
import Left from '../../../components/CommonHeader/left'
import Right from '../../../components/CommonHeader/right'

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

  const [inputValue, setInputValue] = useState('')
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
  const [condition1, setCondition1] = useState([])
  const [condition2, setCondition2] = useState([])
  const [condition3, setCondition3] = useState([])
  const [name1, setName1] = useState('厂商型号')
  const [name2, setName2] = useState('健康状态')
  const [name3, setName3] = useState('上架位置')
  const [isOpen1, setIsOpen1] = useState(false)
  const [isOpen2, setIsOpen2] = useState(false)
  const [isOpen3, setIsOpen3] = useState(false)
  const [isShowSearch, setIsShowSearch] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        setIsOpen1(false)
        setIsOpen2(false)
        setIsOpen3(false)
        // setCondition1([])
        // setCondition2([])
        // setCondition3([])
        // setName1('厂商型号')
        // setName2('健康状态')
        // setName3('上架位置')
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

  const healthStatus = condition2.map(item => item.id)[0]
  const productName = condition1.map(item => item.name)[1]
  const dLocation = condition3.map(item => item.id)

  const [gid, fid, pid] = dLocation

  const handleSearch = (init, searchText = '') => {
    const getData = async () => {
      // condition1
      // condition2
      // condition3
      // searchValue
      let url = `/assetManagement/queryAssetsByCondition?page=${searchResult.page}&incorporateManagementStatus=1`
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
      if (searchText) {
        url += `&serialNum=${searchText}`
      }
      const res = await getFetch(url, navigation)
      console.log('res++', res)
      setSearchResult({
        ...res,
        data: init ? res.data : [...searchResult.data, ...res.data],// 其他条件变化触发第一页更新
        showFoot: 0,
        page: init ? 1 : searchResult.page
      })
    }
    getData()
  }

  useEffect(() => {
    handleSearch(false)
  }, [searchResult.page])

  useEffect(() => {
    handleSearch(true)
  }, [healthStatus, productName, gid, fid, pid, inputValue])

  const handleGoDetail = (guid) => {
    navigation.navigate('deviceDetails', { id: guid })
  }

  const renderItem = (renderProps) => {
    const { deviceName, healthStatus, ip, serialNum, joinDeviceType, guid } = renderProps.item
    return (
      <TouchableOpacity onPress={() => handleGoDetail(guid)}>
        <Card containerStyle={{ borderRadius: 10 }}>
          <View
            style={{
              marginBottom: hdp(10),
              flexDirection: 'row',
              justifyContent: 'space-between'
            }}>
            <Text>
              <Badge
                status={healthStatus === 'OK' ? 'success' : 'error'}
              />
              &nbsp;{deviceName}
            </Text>

            <Text
              style={{
                fontSize: 12,
                color: colors.grey1
              }}
            >{joinDeviceType?.split('-')[0]}
            </Text>

          </View>
          <Card.Divider />
          <View>
            <Text style={{ color: colors.grey3 }}>IP:{ip}</Text>
            <Text style={{ color: colors.grey3 }}>序列号:{serialNum}</Text>
          </View>
        </Card>
      </TouchableOpacity>

    );
  }


  const onChangeText = (value) => {
    setInputValue(value)
  }

  const onSubmitEditing = () => {
    handleSearch(true, inputValue)
  }

  const handleClearInput = () => {
    setInputValue('')
  }

  const handleToSearch = () => {
    setIsShowSearch(true)
  }

  const handleToHeader = () => {
    setInputValue('')
    setIsShowSearch(false)
  }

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


  const HeaderTool = () => {
    return (
      <View style={{ flexDirection: 'column', marginTop: -hdp(15) }}>
        <View style={{ height: hdp(50) }}>
          {isShowSearch ?
            <RNSearchBar
              onChangeText={onChangeText}
              inputValue={inputValue}
              onSubmitEditing={onSubmitEditing}
              handleToHeader={handleToHeader}
              handleClearInput={handleClearInput}
            />
            : <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '100%',
                alignItems: 'center'
              }}>
              <Left title='监测' />
              <Right handleToSearch={handleToSearch} />
            </View>
          }
        </View>
        <View
          style={{
            width: '100%',
            height: hdp(20),
            flexDirection: 'row',
            justifyContent: 'space-between',
            position: 'absolute',
            top: hdp(40),
            backgroundColor: 'white'
          }}
        >
          <RNCascader
            name={name1}
            isOpen={isOpen1}
            handleClickMenu={handleClickMenu1}
          />

          <RNCascader
            name={name2}
            isOpen={isOpen2}
            handleClickMenu={handleClickMenu2}
          />

          <RNCascader
            name={name3}
            isOpen={isOpen3}
            handleClickMenu={handleClickMenu3}
          />
        </View>
      </View>

    )
  }

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: { height: hdp(90) },
      headerTitle: () => <HeaderTool />
    });
  }, [navigation, inputValue, isShowSearch, name1, name2, name3, isOpen1, isOpen2, isOpen3]);

  const resetPosition = () => {
    return { position: isOpen1 || isOpen2 || isOpen3 ? 'absolute' : 'relative' }
  }

  const handSelectSubmit1 = (selects) => {
    console.log('selects', selects[1]['name'])
    setIsOpen1(false)
    setCondition1(selects)
    setName1(selects[1].name)
  }

  const handSelectSubmit2 = (selects) => {
    console.log('selects', selects[0]['name'])
    setIsOpen2(false)
    setCondition2(selects)
    setName2(selects[0].name)
  }

  const handSelectSubmit3 = (selects) => {
    console.log('selects', selects[2]['name'])
    setIsOpen3(false)
    setCondition3(selects)
    setName3(selects[2].name)
  }

  const handleClickMenu1 = () => {
    setTimeout(() => {
      setIsOpen2(false)
      setIsOpen1(!isOpen1)
    }, 0)

  }

  const handleClickMenu2 = () => {
    setTimeout(() => {
      setIsOpen1(false)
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
    setCondition1([])
    setName1('厂商型号')
  }
  const clearSelectedItem2 = () => {
    setIsOpen2(false)
    setCondition2([])
    setName2('健康状态')
  }
  const clearSelectedItem3 = () => {
    setIsOpen3(false)
    setCondition3([])
    setName3('上架位置')
  }

  return (
    <View style={{ backgroundColor: colors.bg1 }}>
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
        { width: '100%', },
        resetPosition()
      ]}>


        <View style={styles.safecontainer}>
          <FlatList
            showsVerticalScrollIndicator={false}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.08}
            data={searchResult?.data}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            ListFooterComponent={renderFooter}
          />
        </View>
      </View>
    </View >
  );
}

const styles = StyleSheet.create({
  safecontainer: {
    height: '100%'
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: hdp(10),
    marginVertical: hdp(8),
    marginHorizontal: hdp(16),
  },
  title: {
    fontSize: 32,
  },
  footer: {
    flexDirection: 'row',
    height: hdp(20),
    justifyContent: 'center',
  },
  search: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    height: hdp(50)
  },
  searchItem: {
    padding: hdp(10),
    backgroundColor: 'oldlace',
    borderWidth: 1,
    borderColor: '#FFFAF0',
    borderRadius: 10
  },
  tagItem: {
    // backgroundColor: 'yellow',
    padding: hdp(5),
    width: wdp(100),
    marginRight: wdp(10),
    flexWrap: 'nowrap',
    flexDirection: 'row',
    alignItems: 'center'
  },
  tagsty: {
    fontSize: 5,
    flexWrap: 'nowrap',
    flexDirection: 'row',
    color: 'black'
  }
});