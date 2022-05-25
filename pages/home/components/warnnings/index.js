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
import AnimatedViewFilter from '../../../components/AnimatedViewFilter';
import colors from '../../../config/colors';
import fonts from '../../../config/fonts';
import Empty from '../../../components/Empty';
import gjRenderItem from '../../../components/RenderItems/gjRenderItem';

const NAME1 = '发生时间'
const NAME2 = '告警级别'
const NAME3 = '设备类型'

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
  const [isOpen4, setIsOpen4] = useState(false)
  const [isShowSearch, setIsShowSearch] = useState(false)
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [index, setIndex] = useState(0)



  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch('/assetManagement/queryDeviceCabinetClassify', navigation)
      setWarnList(res)
    }
    getApi()
  }, [])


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
  }, [state, startTime, endTime, severity, type, deviceType])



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
    return { position: isOpen1 || isOpen2 || isOpen3 || isOpen4 ? 'absolute' : 'relative' }
  }


  const handleClickMenu4 = () => {
    setTimeout(() => {
      setIsOpen1(false)
      setIsOpen2(false)
      setIsOpen3(false)
      setIsOpen4(!isOpen4)
    }, 0)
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
        // name1={name1}
        // name2={name2}
        // name3={name3}
        // isOpen1={isOpen1}
        // isOpen2={isOpen2}
        // isOpen3={isOpen3}
        isOpen4={isOpen4}
        // handleClickMenu1={handleClickMenu1}
        // handleClickMenu2={handleClickMenu2}
        // handleClickMenu3={handleClickMenu3}
        handleClickMenu4={handleClickMenu4}
        pathName='search'
        from='gaojing'
      />
    });
  }, [isShowSearch, name1, name2, name3, isOpen1, isOpen2, isOpen3, isOpen4]);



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


        <AnimatedViewFilter isOpen={isOpen4} fadeAnim={fadeAnim} options={getList(warnList)} />

      </View>
      <View style={resetPosition()}>
        <FlatList
          showsVerticalScrollIndicator={false}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.08}
          data={data}
          ListEmptyComponent={<Empty otherHeight={45} />}
          renderItem={gjRenderItem}
          keyExtractor={item => item.id}
          ListFooterComponent={renderFooter}
          onScroll={ref.current.animatedEvent}
        />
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