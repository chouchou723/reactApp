import React, { useEffect, useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Animated
} from 'react-native';
import { Text, Badge, Image, SearchBar, Card } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import { getFetch } from '../../../../utils'
import colors from '../../../config/colors'
import CascadePickerCom from '../../../components/CascadePickerCom'
import { hdp, wdp, pTx } from '../../../../size';
const { width, height } = Dimensions.get("window"); //第一种写法
import fwq from '../home/imgs/3.png'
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

const ConditionCom = ({ conditions, setConditions }) => {
  if (Array.isArray(conditions) && conditions.length > 0) {
    return (
      <View style={styles.tagItem}>
        <View>
          <Text numberOfLines={1}>{conditions.map(item => item.name).join('/')}</Text>
        </View>
        <View style={{ width: wdp(15) }}>
          <TouchableOpacity
            onPress={() => setConditions([])}
          >
            <Icon name="ios-close-circle-outline" size={15} />
          </TouchableOpacity>
        </View>
      </View>
    )
  }
  return null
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
  const [modalVisible, setModalVisible] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [curCascade, setCurCascade] = useState(1);
  const [menuLevel, setMenuLevel] = useState(0);
  const [name1, setName1] = useState('厂商型号')
  const [name2, setName2] = useState('健康状态')
  const [name3, setName3] = useState('上架位置')
  const [isOpen1, setIsOpen1] = useState(false)
  const [isOpen2, setIsOpen2] = useState(false)
  const [isOpen3, setIsOpen3] = useState(false)
  const [headerTop, setHeaderTop] = useState(new Animated.Value(0))
  const [isShowSearch, setIsShowSearch] = useState(false)
  const ref = useRef({})
  const fadeAnim = useRef(new Animated.Value(0)).current;


  useEffect(() => {
    ref.current.top = headerTop.interpolate({
      inputRange: [0, 270, 271, 280],
      outputRange: [0, -50, -50, -50]
    })

    ref.current.animatedEvent = Animated.event([
      {
        nativeEvent: {
          contentOffset: { y: headerTop }
        }
      }
    ], { useNativeDriver: false })
  }, [])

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

  const cascadesData = {
    1: cascade1,
    2: cascade2,
    3: cascade3
  }[curCascade]

  // search
  console.log('cascade3', cascade3)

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
        {/* <View
          style={{
            marginBottom: hdp(10),
            backgroundColor: 'white',
            padding: hdp(10),
            height: hdp(90),
            borderRadius: 10,
            color: 'black',
            justifyContent: 'space-around'
          }}
        >

          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>

            <View style={{ paddingRight: 10 }}>
              <Image
                source={fwq}
                style={{ width: 50, height: 50 }}
                PlaceholderContent={<ActivityIndicator />}
              />
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Badge status={healthStatus === 'OK' ? 'success' : 'error'} />
                  <Text style={{ fontSize: 16 }}>&nbsp;{deviceName}</Text>
                </View>
                <View style={{
                  backgroundColor: '#E0FFFF',
                  borderRadius: 5,
                  padding: hdp(2),
                  width: wdp(50),
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: 'center',
                  borderColor: '#20B2AA',
                  borderWidth: 0.5
                  // marginLeft: pTx(5)
                }}>
                  <Text style={{
                    fontSize: 10,
                    color: '#20B2AA',
                    // width: 50,
                    textAlign: 'center'
                  }}>
                    {joinDeviceType?.split('-')[0]}
                  </Text>
                </View>
              </View>

              <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                <Text>IP:<Text style={{ color: '#696969' }}>{ip}</Text></Text>
              </View>
              <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                <Text>序列号:<Text style={{ color: '#696969' }}>{serialNum}</Text></Text>
              </View>
            </View>
          </View>
        </View> */}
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

  const handleCancel = () => {
    setModalVisible(false)
  }
  const handleConfirm = (dataArray) => {
    console.log('dataArray', dataArray)
    if (curCascade === 1) {
      setCondition1(dataArray)
    }
    if (curCascade === 2) {
      setCondition2(dataArray)
    }
    if (curCascade === 3) {
      setCondition3(dataArray)
    }
    setModalVisible(false)
  }

  const handleShowSearch = () => {
    setShowSearch(true)
  }

  const goback = () => {
    setShowSearch(false)
  }
  const handleSelect = (num) => {
    setCurCascade(num)
    setModalVisible(true)
    if (num === 1) { // 厂商型号是2级菜单
      setMenuLevel(2)
    }
    if (num === 2) {// 健康状态是1级菜单
      setMenuLevel(1)
    }
    if (num === 3) {// 上架位置是3级菜单
      setMenuLevel(3)
    }
  }

  const HeaderTool = () => {
    return (
      <View style={{ flexDirection: 'column', marginTop: -hdp(20) }}>
        <View style={{}}>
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
      headerStyle: { height: hdp(100) },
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
      setIsOpen2(!isOpen2)
    }, 0)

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
      />




      <View style={[
        {
          width: '100%',
          // marginTop: hdp(30),
        },
        resetPosition()
      ]

      }>

        {/* <Animated.View style={[styles.search, { top: ref.current.top }]}>
          {[{ name: '厂商型号', key: 1 }, { name: '健康状态', key: 2 }, { name: '上架位置', key: 3 }]
            .map((item, index) => <TouchableOpacity key={index} onPress={() => handleSelect(item.key)}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <Text style={{ color: '#696969' }}>{item.name}</Text>
                <Icon
                  name={curCascade === item.key && modalVisible
                    ? 'chevron-down-outline' : 'chevron-up-outline'}
                  size={18}
                  color='#696969'
                />
              </View>
            </TouchableOpacity>)}
        </Animated.View> */}
        {/* <Animated.View style={[styles.tagsty, { top: ref.current.top }]}>

          <ConditionCom
            conditions={condition1}
            setConditions={setCondition1}
          />

          <ConditionCom
            conditions={condition2}
            setConditions={setCondition2}
          />

          <ConditionCom
            conditions={condition3}
            setConditions={setCondition3}
          />

        </Animated.View> */}

        <CascadePickerCom
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          cascadesData={cascadesData}
          handleCancel={handleCancel}
          handleConfirm={handleConfirm}
          menuLevel={menuLevel}
        />


        {/* <Animated.View style={{ top: ref.current.top }}> */}
        <View style={styles.safecontainer}>
          <FlatList
            showsVerticalScrollIndicator={false}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.08}
            data={searchResult?.data}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            ListFooterComponent={renderFooter}
          // onScroll={ref.current.animatedEvent}
          />
        </View>
        {/* </Animated.View> */}
      </View>
    </View >
  );
}

const styles = StyleSheet.create({
  safecontainer: {
    height: '100%'
    // flex: 1
    //  marginTop: StatusBar.currentHeight || 0,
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