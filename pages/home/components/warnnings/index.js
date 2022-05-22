import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StatusBar,
  TextInput,
  Dimensions,
  Animated
} from 'react-native';
import {
  Text,
  Badge,
  Card,
  Tab,
  TabView
} from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import DatePicker from 'react-native-datepicker'
import { CascadePicker } from "react-native-slidepicker";
import { getFetch } from '../../../../utils'
import { pTx, hdp, wdp } from '../../../../size';
const { width, height } = Dimensions.get("window"); //第一种写法
import HeaderTool from '../../../components/HeaderTool';
import AnimatedView from '../../../components/AnimatedView';
import colors from '../../../config/colors';
import fonts from '../../../config/fonts';
import Empty from '../../../components/Empty';

const NAME1 = '发生时间'
const NAME2 = '告警级别'
const NAME3 = '设备类型'

const warnTypeObj = {
  Critical: "严重",
  Warning: "警告",
  Minor: "轻微",
}
const wcolors = {
  Critical: "red",
  Warning: "#DAA520",
  Minor: "#FFDAB9",
}
const warnType = [
  {
    "name": "严重",//Critical
    "id": 'Critical'
  },
  {
    "name": "警告",//Warning
    "id": 'Warning'
  },
  {
    "name": "轻微",// Minor
    "id": 'Minor'
  }
]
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
  const [showSearch, setShowSearch] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [state, setState] = useState('untreated') //untreated待处理 processe已处理 masked已屏蔽
  const [conditionIndex, setConditionIndex] = useState(1)
  const [startTime, setstartTime] = useState('') // condition1
  const [endTime, setEndTime] = useState('')
  const [menuLevel, setMenuLevel] = useState(1)
  const [warnList, setWarnList] = useState([])
  const [condition2, setCondition2] = useState([])
  const [condition3, setCondition3] = useState([])
  const [inputValue, setInputValue] = useState('')

  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)
  const [headerTop, setHeaderTop] = useState(new Animated.Value(0))
  const ref = useRef({})

  const [name1, setName1] = useState(NAME1)
  const [name2, setName2] = useState(NAME2)
  const [name3, setName3] = useState(NAME3)
  const [isOpen1, setIsOpen1] = useState(false)
  const [isOpen2, setIsOpen2] = useState(false)
  const [isOpen3, setIsOpen3] = useState(false)
  const [isShowSearch, setIsShowSearch] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [index, setIndex] = useState(0)

  useEffect(() => {
    ref.current.top = headerTop.interpolate({
      inputRange: [0, 270, 271, 280],
      outputRange: [0, -90, -90, -90]
    })

    ref.current.animatedEvent = Animated.event([
      {
        nativeEvent: {
          contentOffset: { y: headerTop }
        }
      }
    ], { useNativeDriver: false })
  }, [])

  const handleClick = (t) => {
    setState(t)
  }

  const handleShowSearch = () => {
    setShowSearch(true)
  }

  const handleClickBtn = (t) => {
    setModalVisible(true)
    setConditionIndex(t)
    if (t === 2) {
      setMenuLevel(1)
    }
    if (t === 3) {
      setMenuLevel(4)
    }
  }

  const onPressLearnMore = (n) => {
    if (n === 1) {
      setModalVisible(false)
    }
    if (n === 0) {
      setModalVisible(false)
    }
  }

  const handleCancel = () => {
    setModalVisible(false)

  }

  const handleConfirm = (arr) => {
    setModalVisible(false)
    if (conditionIndex === 2) {
      setCondition2(arr)
    }
    if (conditionIndex === 3) {
      setCondition3(arr)
    }
  }

  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch('/assetManagement/queryDeviceCabinetClassify', navigation)
      setWarnList(res)
    }
    getApi()
  }, [])

  const dataSource = {
    2: warnType,
    3: getList(warnList)
  }[conditionIndex]


  const onEndReached = (num) => {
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

  const renderFooter = () => {
    if (showFoot === 1) {
      return (
        <View style={styles.footer}>
          <Text>没有更多数据了</Text>
        </View>
      );
    } else if (showFoot === 2) {
      return (
        <View style={styles.footer}>
          <Text>正在加载更多数据...</Text>
        </View>
      );
    } else if (showFoot === 0) {
      return (
        <View style={styles.footer}>
          <Text></Text>
        </View>
      );
    }
  }
  const severity = condition2.map(item => item.id)[0]
  const type = condition3[0]?.id
  const deviceType = condition3[condition3.length - 1]?.id

  const handleSearch = async (init) => {

    let url = `/warning/queryAllWarning?page=${page}`
    if (state) {
      url += `&state=${state}`
    }
    if (startTime && endTime) {
      url += `&startTime=${startTime}&endTime=${endTime}`
    }
    if (severity) {
      url += `&severity=${severity}`
    }
    if (type) {
      url += `&type=${type}`
    }
    if (deviceType) {
      url += `&deviceType=${deviceType}`
    }

    if (inputValue) {
      url += `&warnContent=${inputValue}`
    }

    const res = await getFetch(url, navigation)
    setCount(res.count)
    setData(page === 1 ? res.data : [...data, ...res.data])
    setShowFoot(0)
    setPage(init ? 1 : page)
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
    handleSearch(false)
  }, [page])

  useEffect(() => {
    handleSearch(true)
  }, [state, startTime, endTime, severity, inputValue, type, deviceType])

  const onChangeText = (value) => {
    setInputValue(value)
  }

  const goDetail = (item) => {
    navigation.navigate('warnDetails', { item: item, state: state })
  }


  const renderItem = (renderProps) => {
    const { deviceName, ip, message, createTime, severity, objectName } = renderProps.item
    return (
      <TouchableOpacity onPress={() => goDetail(renderProps)}>
        <Card containerStyle={{ borderRadius: 10 }}>
          <View
            style={{
              marginBottom: hdp(10),
              flexDirection: 'row',
              justifyContent: 'space-between'
            }}>
            <Text> {`${deviceName || objectName} ${ip ? `(IP:${ip})` : ''}`}</Text>
            <Text
              style={{
                fontSize: 12,
                color: colors.grey1
              }}
            ><Badge badgeStyle={{ backgroundColor: wcolors[severity] }} />&nbsp;{warnTypeObj[severity]}告警
            </Text>

          </View>
          <Card.Divider />
          <View>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center'
            }}>
              <Icon name="alert-circle-outline" size={17} color={colors.primary2} />
              <Text numberOfLines={1}
                style={{ color: colors.grey1 }}>&nbsp;{message}</Text>
            </View>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center'
            }}>
              <Icon name="alarm-outline" size={18} color={colors.primary2} />
              <Text style={{ color: colors.grey1 }}>&nbsp;{createTime}</Text>
            </View>
          </View>
        </Card>
      </TouchableOpacity>

    );
  }

  const handleSearchByInput = () => {
    handleSearch(true)
  }


  const onSubmitEditing = (input_value) => {
    handleSearch(true, input_value.nativeEvent.text)
  }

  const handleClearInput = () => {
    handleSearch(true, '')
  }

  const handleToSearch = () => {
    setIsShowSearch(true)
  }

  const handleToHeader = () => {
    setIsShowSearch(false)
  }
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
    console.log('selects', selects[3]['name'])
    setIsOpen3(false)
    setCondition3(selects)
    setName3(selects[3].name)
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
    setName1(NAME1)
  }
  const clearSelectedItem2 = () => {
    setIsOpen2(false)
    setCondition2([])
    setName2(NAME2)
  }
  const clearSelectedItem3 = () => {
    setIsOpen3(false)
    setCondition3([])
    setName3(NAME3)
  }
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: { height: hdp(90) },
      headerTitle: () => <HeaderTool
        title='告警'
        isShowSearch={isShowSearch}
        onSubmitEditing={onSubmitEditing}
        handleToHeader={handleToHeader}
        handleClearInput={handleClearInput}
        handleToSearch={handleToSearch}
        name1={name1}
        name2={name2}
        name3={name3}
        isOpen1={isOpen1}
        isOpen2={isOpen2}
        isOpen3={isOpen3}
        handleClickMenu1={handleClickMenu1}
        handleClickMenu2={handleClickMenu2}
        handleClickMenu3={handleClickMenu3}
      />
    });
  }, [isShowSearch, name1, name2, name3, isOpen1, isOpen2, isOpen3]);

  useEffect(() => {
    const cur_tab = {
      0: 'untreated',
      1: 'processe',
      2: 'masked'
    }[index]
    setState(cur_tab)
  }, [index])

  //           placeholder="流水号/告警设备/设备IP/序列号"
  console.log('index', index)

  return (
    <View
      style={{
        backgroundColor: colors.bg1,
        flex: 1
      }}
    >
      <View>
        {/* <AnimatedView
          name={name1}
          label='name'
          value='id'
          children='list'
          options={cascade1}
          isOpen={isOpen1}
          handSelectSubmit={handSelectSubmit1}
          menuLevel={1}
          fadeAnim={fadeAnim}
          clearSelectedItem={clearSelectedItem1}
        /> */}

        <AnimatedView
          label='name'
          value='id'
          children='list'
          options={warnType}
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
          options={getList(warnList)}
          isOpen={isOpen3}
          handSelectSubmit={handSelectSubmit3}
          menuLevel={4}
          fadeAnim={fadeAnim}
          clearSelectedItem={clearSelectedItem3}
        />
      </View>
      <View style={[resetPosition()]}>
        <Animated.View style={{
          top: ref.current.top,
          height: 45,
          // backgroundColor: 'red'
        }}>
          <Tab
            indicatorStyle={{
              backgroundColor: colors.feishu3,
              opacity: 0.6
            }}
            variant="primary"
            value={index}
            onChange={setIndex}
          >
            <Tab.Item
              title="待处理"
              containerStyle={{
                backgroundColor: colors.primary2,
              }}
              titleStyle={{ fontSize: 12 }}
              icon={{
                name: 'timer',
                type: 'ionicon',
                color: 'white',
                size: 18
              }}
            />
            <Tab.Item
              title="已处理"
              containerStyle={{
                backgroundColor: colors.primary2,
              }}
              titleStyle={{ fontSize: 12 }}
              icon={{
                name: 'create',
                type: 'ionicon',
                color: 'white',
                size: 18
              }}
            />
            <Tab.Item
              title="已屏蔽"
              containerStyle={{
                backgroundColor: colors.primary2,
              }}
              titleStyle={{ fontSize: 12 }}
              icon={{
                name: 'eye-off',
                type: 'ionicon',
                color: 'white',
                size: 18
              }}
            />
          </Tab>
        </Animated.View>
        <Animated.View style={[{ top: ref.current.top }]}>
          <FlatList
            showsVerticalScrollIndicator={false}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.08}
            data={data}
            ListEmptyComponent={<Empty otherHeight={45} />}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            ListFooterComponent={renderFooter}
            onScroll={ref.current.animatedEvent}
          />
        </Animated.View>
      </View>
    </View >
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    height: hdp(70),
    justifyContent: 'center',
  }
})