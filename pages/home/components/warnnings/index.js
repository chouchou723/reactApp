import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Button,
  FlatList,
  SafeAreaView,
  StatusBar,
  TextInput,
  Dimensions
} from 'react-native';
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
  const [searchResult, setSearchResult] = useState({
    count: 0,
    page: 1,
    data: [],
    code: 0,
    //网络请求状态
    showFoot: 0, // 控制foot， 0：隐藏footer  1：已加载完成,没有更多数据   2 ：显示加载中
  })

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
      const res = await getFetch('/assetManagement/queryDeviceCabinetClassify')
      console.log('res', res)
      setWarnList(res)
    }
    getApi()
  }, [])

  const dataSource = {
    2: warnType,
    3: getList(warnList)
  }[conditionIndex]

  console.log('condition', condition2, condition3)

  const onEndReached = (num) => {
    console.log('onEndReached======')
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
        <View style={{ height: pTx(30), alignItems: 'center', justifyContent: 'flex-start', }}>
          <Text style={{ color: '#999999', fontSize: pTx(14), marginTop: pTx(5), marginBottom: pTx(5), }}>
            没有更多数据了
          </Text>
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
  const severity = condition2.map(item => item.id)[0]

  const type = condition3[0]?.id
  const deviceType = condition3[condition3.length - 1]?.id

  const handleSearch = (init) => {
    const getData = async () => {
      let url = `/warning/queryAllWarning?page=${searchResult.page}`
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

      const res = await getFetch(url)

      setSearchResult({
        ...res,
        data: init ? res.data : [...searchResult.data, ...res.data],// 其他条件变化触发第一页更新
        showFoot: 0,
        page: init ? 1 : searchResult.page
      })

    }
    getData()
  }

  const opt = props?.route?.params?.opt //详情处理跳转刷新页面

  useEffect(() => {
    if (opt) {
      handleSearch(true)
    }
  }, [opt])

  useEffect(() => {
    handleSearch(false)
  }, [searchResult.page])

  useEffect(() => {
    handleSearch(true)
  }, [state, startTime, endTime, severity, inputValue, type, deviceType])

  const onChangeText = (value) => {
    console.log(value)
    setInputValue(value)
  }

  const goDetail = (item) => {
    navigation.navigate('warnDetails', { item: item })
    // 
  }

  const renderItem = (renderProps) => {
    console.log('renderProps', renderProps)
    const { deviceName, ip, message, createTime, severity } = renderProps.item
    return <TouchableOpacity onPress={() => goDetail(renderProps.item)}>
      <View style={{
        flexDirection: 'row',
        margin: pTx(5),
        padding: pTx(5),
        backgroundColor: 'white',
        borderRadius: pTx(10),
      }}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Icon name="ios-megaphone" size={pTx(20)} color={colors[severity]} />
          <Text>{warnTypeObj[severity]}告警</Text>
        </View>
        <View style={{ flex: 4 }}>
          <Text>{`${deviceName}(IP:${ip})`}</Text>
          <Text numberOfLines={1}>{message}</Text>
          <Text>{createTime}</Text>
        </View>
      </View>
    </TouchableOpacity>
  }

  const handleSearchByInput = () => {
    handleSearch(true)
  }

  const goback = () => {
    setShowSearch(false)
  }

  const onSubmitEditing = () => {

  }

  return (
    <View
      style={{
        paddingRight: pTx(15),
        paddingLeft: pTx(15),
        height: height - pTx(100)
      }}
    >
      {
        showSearch ?
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: pTx(10),
              paddingLeft: pTx(25),
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: pTx(10),
            }} >
            {/* <Image source={require('../images/search/magnifier.png')} style={{ width: 15, height: 15 }}></Image> */}
            <TextInput underlineColorAndroid="transparent" placeholder="流水号/告警设备/设备IP/序列号" style={{ marginLeft: 10, width: '80%' }}
              onChangeText={onChangeText}
              value={inputValue}
              onSubmitEditing={onSubmitEditing}>
            </TextInput>
            <TouchableOpacity onPress={handleSearchByInput}>
              <Text style={{ color: '#0391ff', fontSize: pTx(14) }}>搜索</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={goback}><Icon name="ios-close" size={pTx(15)} />
            </TouchableOpacity>
          </View> :
          <>
            <View style={styles.selects}>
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
            <View style={styles.coditions}>
              <TouchableOpacity onPress={() => handleClickBtn(1)}>
                <Text style={styles.searchItem}>发生时间</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleClickBtn(2)}>
                <Text style={styles.searchItem}>告警级别</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleClickBtn(3)}>
                <Text style={styles.searchItem}>设备类型</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleShowSearch}>
                <View style={styles.searchItem}>
                  <Icon name="ios-search-outline" size={pTx(12)} />
                </View>
              </TouchableOpacity>
            </View></>
      }
      <>
        <View style={styles.tagsty}>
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

        <SafeAreaView style={styles.safecontainer}>
          <FlatList
            onEndReached={onEndReached}
            onEndReachedThreshold={0.08}
            data={searchResult?.data}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            ListFooterComponent={renderFooter}
          />
        </SafeAreaView>
      </>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={{ backgroundColor: 'blue' }}>
          {conditionIndex === 1 ?
            <>
              <Text style={{ color: 'white', margin: pTx(5) }}>开始时间</Text>
              <View style={{ justifyContent: 'center', flexDirection: 'row' }}>
                <DatePicker
                  style={{ width: pTx(200) }}
                  date={startTime}
                  mode="date"
                  placeholder="请选择"
                  format="YYYY-MM-DD"
                  // minDate="2016-05-01"
                  // maxDate="2016-06-01"
                  confirmBtnText="确定"
                  cancelBtnText="取消"
                  // customStyles={{
                  //   dateIcon: {
                  //     position: 'absolute',
                  //     left: 0,
                  //     top: 4,
                  //     marginLeft: 0
                  //   },
                  //   dateInput: {
                  //     marginLeft: 36
                  //   }
                  //   // ... You can check the source to find the other keys.
                  // }}
                  onDateChange={(date) => { setstartTime(date) }}
                />
              </View>
              <Text style={{ color: 'white', margin: 5 }}>结束时间</Text>
              <View style={{ justifyContent: 'center', flexDirection: 'row' }}>
                <DatePicker
                  style={{ width: pTx(200) }}
                  date={endTime}
                  mode="date"
                  placeholder="请选择"
                  format="YYYY-MM-DD"
                  // minDate="2016-05-01"
                  // maxDate="2016-06-01"
                  confirmBtnText="确定"
                  cancelBtnText="取消"
                  // customStyles={{
                  //   dateIcon: {
                  //     position: 'absolute',
                  //     left: 0,
                  //     top: 4,
                  //     marginLeft: 0
                  //   },
                  //   dateInput: {
                  //     marginLeft: 36
                  //   }
                  //   // ... You can check the source to find the other keys.
                  // }}
                  onDateChange={(date) => { setEndTime(date) }}
                />
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-around', margin: pTx(10) }}>
                <Button
                  onPress={() => onPressLearnMore(1)}
                  title="确定"
                />
                <Button
                  onPress={() => onPressLearnMore(0)}
                  title="取消"
                />
              </View>
            </> :
            <CascadePicker
              dataSource={dataSource}
              cancel={handleCancel}
              confirm={handleConfirm}
              pickerDeep={menuLevel}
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
    margin: pTx(5)
  },
  selected: {
    color: 'green',
    backgroundColor: 'oldlace',
  },
  noselect: {
    color: 'black'
  },
  coditions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  safecontainer: {
    // marginTop: StatusBar.currentHeight || 0,
    // marginBottom: 100
  },
  footer: {
    flexDirection: 'row',
    height: pTx(24),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: pTx(10),
  },
  tagItem: {
    // backgroundColor: 'yellow',
    padding: pTx(5),
    width: pTx(100),
    marginRight: pTx(10),
    flexWrap: 'nowrap',
    flexDirection: 'row',
  },
  tagsty: {
    fontSize: pTx(5),
    flexWrap: 'nowrap',
    flexDirection: 'row',
  },
  searchItem: {
    padding: pTx(5),
    backgroundColor: 'oldlace',
    borderRadius: pTx(10)
  },
})