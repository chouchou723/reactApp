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
import Modal from 'react-native-modal';
import { Text, Badge } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import DatePicker from 'react-native-datepicker'
import { CascadePicker } from "react-native-slidepicker";
import { getFetch } from '../../../../utils'
import { pTx } from '../../../../size';
const { width, height } = Dimensions.get("window"); //第一种写法

const warnTypeObj = {
  Critical: "严重",
  Warning: "警告",
  Minor: "轻微",
}
const colors = {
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

  useEffect(() => {
    ref.current.top = headerTop.interpolate({
      inputRange: [0, 270, 271, 280],
      outputRange: [0, -120, -120, -120]
    })

    ref.current.animatedEvent = Animated.event([
      {
        nativeEvent: {
          contentOffset: { y: headerTop }
        }
      }
    ])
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
      console.log('res', res)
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

  console.log(opt)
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
    return <TouchableOpacity onPress={() => goDetail(renderProps.item)}>
      <View style={{
        flexDirection: 'row',
        margin: pTx(5),
        padding: pTx(10),
        height: pTx(90),
        backgroundColor: 'white',
        borderRadius: pTx(10),
        color: 'black'
      }}>
        <View style={{
          justifyContent: 'center',
          alignItems: 'center',
          // borderRightColor: '#DCDCDC',
          // borderRightWidth: 1,
          width: 70
        }}>
          <Icon name="nuclear" size={pTx(40)} color={colors[severity]} />
          <View>
            <Text style={{ fontSize: 10 }}>
              <Badge badgeStyle={{ backgroundColor: colors[severity] }} />
              &nbsp;{warnTypeObj[severity]}告警</Text>
          </View>
        </View>
        <View style={{ flex: 4, justifyContent: 'space-around', paddingLeft: 5 }}>
          <Text>{`${deviceName || objectName} ${ip ? `(IP:${ip})` : ''}`}</Text>
          <Text numberOfLines={1}><Text style={{ color: '#696969' }}>{message}</Text></Text>
          <Text><Text style={{ color: '#696969' }}>{createTime}</Text></Text>
        </View>
      </View>
    </TouchableOpacity >
  }

  const handleSearchByInput = () => {
    handleSearch(true)
  }

  const onSubmitEditing = () => {

  }
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: () =>
        <View
          style={{
            height: 30,
            backgroundColor: "#fff",
            borderRadius: pTx(10),
            paddingLeft: pTx(25),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between'
          }} >
          <TextInput
            underlineColorAndroid="transparent"
            placeholder="流水号/告警设备/设备IP/序列号"
            style={{ width: '75%', height: 50 }}
            onChangeText={onChangeText}
            value={inputValue}
            onSubmitEditing={onSubmitEditing}
          >
          </TextInput>
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingRight: 10 }}>
            <TouchableOpacity onPress={handleSearchByInput}>
              <Text style={{ color: '#0391ff', fontSize: pTx(14) }}>搜索</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setInputValue('')}><Icon name="ios-close" size={pTx(15)} />
            </TouchableOpacity>
          </View>
        </View>

    });
  }, [navigation, inputValue]);

  return (
    <View
      style={{
        paddingRight: pTx(15),
        paddingLeft: pTx(15),
        height: height - pTx(90),
        color: 'black'
      }}
    >
      <Animated.View style={{ top: ref.current.top }}>
        <View style={[styles.selects]}>
          <TouchableOpacity onPress={() => handleClick('untreated')}>
            <Text style={state === 'untreated' ? styles.selected : styles.noselect}>待处理</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleClick('processe')}>
            <Text style={state === 'processe' ? styles.selected : styles.noselect}>已处理</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleClick('masked')}>
            <Text style={state === 'masked' ? styles.selected : styles.noselect}>已屏蔽</Text>
          </TouchableOpacity>
        </View>
        <View style={[styles.coditions]}>
          {[{ name: '发生时间', key: 1 }, { name: '告警级别', key: 2 }, { name: '设备类型', key: 3 }]
            .map(item => <TouchableOpacity onPress={() => handleClickBtn(item.key)}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center'
              }}>
                <Text style={styles.searchItem}>{item.name}</Text>
                <Icon
                  name={conditionIndex === item.key && modalVisible
                    ? 'chevron-down-outline' : 'chevron-up-outline'}
                  size={18}
                  color='#696969'
                />
              </View>
            </TouchableOpacity>)}
        </View>


        <View style={[styles.tagsty]}>
          {(startTime || endTime) ?
            <TouchableOpacity onPress={() => { setstartTime(''), setEndTime('') }}>
              <View style={styles.tagItem}><Text numberOfLines={1}>{`${startTime}~${endTime}`}</Text><Icon name="ios-close-circle-outline" size={pTx(15)} /></View>
            </TouchableOpacity> : null}
          {
            condition2.length > 0 ?
              <TouchableOpacity onPress={() => { setCondition2([]) }}>
                <View style={styles.tagItem}><Text numberOfLines={1}>{condition2[0]?.name}</Text><Icon name="ios-close-circle-outline" size={pTx(15)} /></View>
              </TouchableOpacity> : null
          }
          {
            condition3.length > 0 ?
              <TouchableOpacity onPress={() => { setCondition3([]) }}>
                <View style={styles.tagItem}><Text numberOfLines={1}>{condition3.map(item => item.name).join('/')}</Text><Icon name="ios-close-circle-outline" size={pTx(15)} /></View>
              </TouchableOpacity> : null
          }
        </View>
      </Animated.View>
      <Animated.View style={{ top: ref.current.top }}>
        <SafeAreaView style={styles.safecontainer}>
          <FlatList
            showsVerticalScrollIndicator={false}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.08}
            data={data}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            ListFooterComponent={renderFooter}
            onScroll={ref.current.animatedEvent}
          />
        </SafeAreaView>
      </Animated.View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
        style={{ flex: 1, margin: 0, justifyContent: 'flex-end' }}
      >
        <View style={{ backgroundColor: '#F5F5F5' }}>
          {conditionIndex === 1 ?
            <View style={{
              backgroundColor: '#999',
              height: 300
            }}>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                backgroundColor: '#444',
                height: 50,
                alignItems: 'center'
              }}>

                <TouchableOpacity onPress={() => onPressLearnMore(0)}>
                  <View><Text style={{ color: 'white', fontSize: 18, padding: 5 }}>取消</Text></View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onPressLearnMore(1)}>
                  <View><Text style={{ color: 'white', fontSize: 18, padding: 5 }}>确定</Text></View>
                </TouchableOpacity>

              </View>
              <View style={{
                alignSelf: 'center',
                marginTop: 50
              }}>
                <Text>开始时间</Text>
                <View>
                  <DatePicker
                    style={{ width: pTx(200) }}
                    date={startTime}
                    mode="date"
                    placeholder="请选择"
                    format="YYYY-MM-DD"
                    onDateChange={(date) => setstartTime(date)}
                    confirmBtnText="确定"
                    cancelBtnText="取消"
                  />
                </View>
              </View>
              <View style={{ alignSelf: 'center' }}>
                <Text>结束时间</Text>
                <View>
                  <DatePicker
                    style={{ width: pTx(200) }}
                    date={endTime}
                    mode="date"
                    placeholder="请选择"
                    format="YYYY-MM-DD"
                    onDateChange={(date) => setEndTime(date)}
                    confirmBtnText="确定"
                    cancelBtnText="取消"
                  />
                </View>
              </View>

            </View> :
            <CascadePicker
              dataSource={dataSource}
              cancel={handleCancel}
              confirm={handleConfirm}
              pickerDeep={menuLevel}
              pickerStyle={{
                itemHeight: 50,
                visibleNum: 5,
                activeBgColor: '#A00',
                activeBgOpacity: 0.5,
                activeFontSize: 19,
                activeFontColor: '#FFF',

                normalBgColor: '#999',
                normalBgOpacity: 1,
                normalFontSize: 13,
                normalFontColor: '#333',
              }}
              headOptions={{
                cancelText: '取消',
                confirmText: '确认',
                headHeight: 50,
                //  borderTopRadius: 10,
                backgroundColor: '#444',
                confirmStyle: { color: '#fff' },
                cancelStyle: { color: '#fff' },
              }}
            />
          }
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  selects: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    height: pTx(40),
    marginBottom: pTx(5),
  },
  selected: {
    color: 'green',
    padding: pTx(10),
    borderBottomWidth: 1,
    borderBottomColor: 'green',
  },
  noselect: {
    color: '#696969',
    padding: pTx(10),
  },
  coditions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: pTx(40),
  },
  safecontainer: {
    // marginTop: StatusBar.currentHeight || 0,
    // marginBottom: 100
  },
  footer: {
    flexDirection: 'row',
    height: pTx(50),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: pTx(30),
  },
  tagItem: {
    // backgroundColor: 'yellow',
    padding: pTx(5),
    width: pTx(100),
    marginRight: pTx(10),
    flexWrap: 'nowrap',
    flexDirection: 'row',
    alignItems: 'center'
  },
  tagsty: {
    fontSize: pTx(5),
    flexWrap: 'nowrap',
    flexDirection: 'row',
    color: 'black'
  },
  searchItem: {
    color: '#696969'
  },
})