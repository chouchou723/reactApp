import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
  Dimensions
} from 'react-native';
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import { getFetch } from '../../../../../utils'
import { CascadePicker } from "react-native-slidepicker";
import { pTx } from '../../../../../size';
const { width, height } = Dimensions.get("window"); //第一种写法

const warnType = {
  Critical: "严重",
  Warning: "警告",
  Minor: "轻微",
  OK: '正常'
}
const colors = {
  Critical: "red",
  Warning: "#DAA520",
  OK: "green",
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

const ConditionCom = ({ conditions, setConditions }) => {
  if (Array.isArray(conditions) && conditions.length > 0) {
    return (
      <View style={styles.tagItem}>
        <View>
          <Text numberOfLines={1}>{conditions.map(item => item.name).join('/')}</Text>
        </View>
        <View style={{ width: pTx(15) }}>
          <TouchableOpacity
            onPress={() => setConditions([])}
          >
            <Icon name="ios-close-circle-outline" size={pTx(15)} />
          </TouchableOpacity>
        </View>
      </View>
    )
  }
  return null
}

export default ({ navigation }) => {
  const [open, setOpen] = React.useState(false);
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


  useEffect(() => {
    const getApi1 = async () => {
      const res = await getFetch(`/assetManagement/queryManufacturerTree`, navigation)
      console.log('queryManufacturerTree', res)
      const cs = getList(res)
      setCascade1(cs)
    }

    // const getApi2 = async () => {
    //   const res = await getFetch(`/assetManagement/queryManufacturerTree`)
    //   console.log('queryManufacturerTree', res)
    //   const cs = getList(res)
    //   setCascade2(cs)
    // }

    const getApi3 = async () => {
      const res = await getFetch(`/dataCenter/queryDataCenterTreeByRole`, navigation)
      console.log('queryDataCenterTreeByRole', res[0].children)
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

  console.log('cascadesData', cascadesData)

  console.log('condition1', condition1)
  console.log('condition2', condition2)
  console.log('condition3', condition3)
  // search

  const healthStatus = condition2.map(item => item.id)[0]
  const productName = condition1.map(item => item.name)[1]
  const dLocation = condition3.map(item => item.id)

  console.log('healthStatus', healthStatus)
  console.log('productName', productName)
  console.log('dLocation', dLocation)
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
      console.log('searchText', searchText)
      if (searchText) {
        url += `&serialNum=${searchText}`
      }
      console.log('url', url)
      const res = await getFetch(url, navigation)
      setSearchResult({
        ...res,
        data: init ? res.data : [...searchResult.data, ...res.data],// 其他条件变化触发第一页更新
        showFoot: 0,
        page: init ? 1 : searchResult.page
      })
      console.log('res', res)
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
        <View
          style={{
            marginBottom: pTx(10),
            backgroundColor: 'white',
            padding: pTx(10),
            height: pTx(90),
            borderRadius: pTx(10),
            color: 'black',
            justifyContent: 'space-around'
          }}
        >
          <View style={{
            flexDirection: 'row',
            width: pTx(200),
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <View style={{ justifyContent: 'flex-start', flexDirection: 'row', alignItems: 'center' }}>
              <Icon name="flash" size={pTx(15)} color={healthStatus === 'OK' ? 'green' : 'red'} />
              <Text>{deviceName}</Text>
            </View>

            <View style={{
              backgroundColor: healthStatus === 'OK' ? 'green' : 'red',
              borderRadius: pTx(5),
              padding: pTx(2),
              width: pTx(50),
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: 'center',
              marginLeft: pTx(5)
            }}>
              <Text style={{ fontSize: pTx(12), color: 'white' }}>{healthStatus === 'OK' ? '正常' : '异常'}</Text>
            </View>
          </View>

          <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
            <Text>IP:<Text style={{ color: '#696969' }}>{ip}</Text></Text>
            <Text>类型:<Text style={{ color: '#696969' }}>{joinDeviceType?.split('-')[0]}</Text></Text>
          </View>
          <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
            <Text>序列号:<Text style={{ color: '#696969' }}>{serialNum}</Text></Text>
          </View>

        </View>
      </TouchableOpacity>

    );
  }

  const handleSearchByInput = () => {
    handleSearch(true, inputValue)
  }

  const onChangeText = (value) => {
    console.log(value)
    setInputValue(value)
  }

  const onSubmitEditing = () => {

  }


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

  return (
    <View style={{
      paddingRight: pTx(15),
      paddingLeft: (15),
      height: height - pTx(120)
    }}>
      <Icon
        name="add-circle-outline"
        size={15}
        style={{ zIndex: 999, position: 'absolute', top: 5, right: 20 }}
        onPress={() => navigation.navigate('zichan_add')}//

      // style={{ alignSelf: 'flex-end' }}
      />

      <View style={{ color: 'black' }}>
        {showSearch ?
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: pTx(10),
              paddingLeft: pTx(25),
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: pTx(10),
              marginBottom: pTx(10),
            }} >
            <TextInput underlineColorAndroid="transparent" placeholder="资产名称/IP/序列号" style={{ marginLeft: pTx(10), width: '80%' }}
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
          <View style={styles.search}>


            {[{ name: '厂商型号', key: 1 }, { name: '健康状态', key: 2 }, { name: '上架位置', key: 3 }]
              .map(item => <TouchableOpacity onPress={() => handleSelect(item.key)}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                  <Text style={{ color: '#696969' }}>{item.name}</Text>
                  <Icon
                    name='chevron-down-outline'
                    size={18}
                    color='#696969'
                  />
                </View>
              </TouchableOpacity>)}
            <TouchableOpacity onPress={handleShowSearch}>
              <View>
                <Icon name="ios-search-outline" size={pTx(20)} />
              </View>
            </TouchableOpacity>
          </View>
        }
      </View>
      <View style={styles.tagsty}>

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

      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
          setModalVisible(!modalVisible);
        }}
      >
        <View style={{ backgroundColor: '#F5F5F5', color: 'black' }}>
          {cascadesData && cascadesData.length > 0 ?
            <CascadePicker
              dataSource={cascadesData}
              cancel={handleCancel}
              confirm={handleConfirm}
              pickerDeep={menuLevel}
              confirmText='确定'
              cancelText='取消'
              pickerStyle={{ activeFontColor: 'green' }}
            /> : null}
        </View>
      </Modal>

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
    </View>
  );
}

const styles = StyleSheet.create({
  safecontainer: {
    //  marginTop: StatusBar.currentHeight || 0,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: pTx(10),
    marginVertical: pTx(8),
    marginHorizontal: pTx(16),
  },
  title: {
    fontSize: pTx(32),
  },
  footer: {
    flexDirection: 'row',
    height: pTx(30),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: pTx(50),
  },
  search: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    height: pTx(60)
  },
  searchItem: {
    padding: pTx(10),
    backgroundColor: 'oldlace',
    borderWidth: 1,
    borderColor: '#FFFAF0',
    borderRadius: pTx(10)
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
  }
});