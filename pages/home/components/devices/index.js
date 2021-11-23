import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  StyleSheet,
  Text,
  StatusBar,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
  TouchableHighlight
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getFetch } from '../../../../utils'
import { CascadePicker } from "react-native-slidepicker";

const getList = (arr) => {
  const res = []
  arr.map(item => {
    const obj = {}
    obj.name = item.label
    obj.id = item.id
    if (item.children) {
      obj.list = []
      item.children.map(child => {
        obj.list.push({
          name: child.label,
          id: child.id,
        })
      })
    }
    res.push(obj)
  })
  return res
}

export default () => {
  const [inputValue, setInputValue] = useState('')
  const [searchResult, setSearchResult] = useState({
    count: 0,
    page: 1,
    data: [],
    code: 0
  })
  const [loadItem, setLoadItem] = useState({
    isLoading: true,
    //网络请求状态
    error: false,
    errorInfo: "",
    dataArray: [],
    showFoot: 0, // 控制foot， 0：隐藏footer  1：已加载完成,没有更多数据   2 ：显示加载中
    isRefreshing: false,//下拉控制
  })
  const [cascades, setCascades] = useState([])
  const [modalVisible, setModalVisible] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  console.log('cascades', cascades)
  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch(`/assetManagement/queryManufacturerTree`)
      console.log('queryManufacturerTree', res)
      const cs = getList(res)
      setCascades(cs)
    }
    getApi()
  }, [])

  useEffect(() => {
    const getData = async () => {
      const res = await getFetch(`/assetManagement/queryAssetsByCondition?page=${searchResult.page}`)
      setSearchResult({ ...res, data: [...searchResult.data, ...res.data] })
      console.log('res', res)
      setLoadItem({ ...loadItem, showFoot: 0 });
    }
    getData()
  }, [searchResult.page])

  const renderItem = (renderProps, index) => {
    const { deviceName, healthStatus, ip, serialNum, joinDeviceType } = renderProps.item
    return (
      <View
        style={{
          marginBottom: 5,
          backgroundColor: 'white',
          padding: 10,
          color: 'black'
        }}
        key={index}
      >
        <View style={{
          flexDirection: 'row',
          width: 180,
          justifyContent: 'space-around',
          alignItems: 'center',
          marginBottom: 5
        }}>
          <Icon name="flash" size={15} color={'red'} />
          <Text>{deviceName}</Text>
          <View style={{
            backgroundColor: 'green',
            borderRadius: 5,
            padding: 2,
            width: 50,
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: 'center'
          }}>
            <Text style={{ fontSize: 12 }}>{healthStatus}</Text>
          </View>
        </View>
        <View>
          <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
            <Text>IP:{ip}</Text>
            <Text>类型:{joinDeviceType?.split('-')[0]}</Text>
          </View>
          <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
            <Text>序列号:{serialNum}</Text>
          </View>
        </View>
      </View>
    );
  }

  const onPress = () => {

  }

  const onChangeText = (value) => {
    console.log(value)
    setInputValue(value)
  }

  const onSubmitEditing = () => {

  }

  const onEndReached = (num) => {
    console.log('num', num)
    console.log('searchResult.page', searchResult.page)
    //如果是正在加载中或没有更多数据了，则返回
    if (loadItem.showFoot != 0) {
      return;
    }
    //如果当前页大于或等于总页数，那就是到最后一页了，返回
    if ((searchResult.page != 1) && (searchResult.page >= searchResult.count)) {
      return;
    } else {
      setLoadItem({ ...loadItem, page: searchResult.page++ })
    }
    //底部显示正在加载更多数据
    setLoadItem({ ...loadItem, showFoot: 2 });
    //获取数据
    // this.fetchData(pageNo);
  }

  const renderFooter = () => {
    if (loadItem.showFoot === 1) {
      return (
        <View style={{ height: 30, alignItems: 'center', justifyContent: 'flex-start', }}>
          <Text style={{ color: '#999999', fontSize: 14, marginTop: 5, marginBottom: 5, }}>
            没有更多数据了
          </Text>
        </View>
      );
    } else if (loadItem.showFoot === 2) {
      return (
        <View style={styles.footer}>
          <Text>正在加载更多数据...</Text>
        </View>
      );
    } else if (loadItem.showFoot === 0) {
      return (
        <View style={styles.footer}>
          <Text></Text>
        </View>
      );
    }
  }
  const ParaData = [
    {
      "name": "Asia",
      "id": 1,
      "list": [
        {
          "name": "China",
          "id": 100,
          "list": [
            {
              "name": "Beijing",
              "id": 1101
            }
          ]
        },
        {
          "name": "South Korea",
          "id": 200,
          "list": []
        }
      ]
    }
  ]
  const handleCancel = () => {
    setModalVisible(false)
  }
  const handleConfirm = (dataArray) => {
    console.log('dataArray', dataArray)
    setModalVisible(false)
  }

  const handleShowSearch = () => {
    setShowSearch(true)
  }

  const goback = () => {
    setShowSearch(false)
  }
  const handleshuju = () => {
    setModalVisible(true)
  }

  const handleDelTag = () => {

  }

  return (
    <View style={{
      paddingRight: 15,
      paddingLeft: 15,
      marginTop: 10,
      marginBottom: 100
    }}>
      <>
        {showSearch ?
          <View
            style={{
              height: 40,
              backgroundColor: "#fff",
              borderRadius: 10,
              paddingLeft: 25,
              flexDirection: 'row',
              alignItems: 'center'
            }} >
            {/* <Image source={require('../images/search/magnifier.png')} style={{ width: 15, height: 15 }}></Image> */}
            <TextInput underlineColorAndroid="transparent" placeholder="资产名称/IP/序列号" style={{ marginLeft: 10, width: '80%' }}
              onChangeText={onChangeText}
              value={inputValue}
              onSubmitEditing={onSubmitEditing}>
            </TextInput>
            <TouchableOpacity onPress={onPress}>
              <Text style={{ color: '#0391ff', fontSize: 14 }}>搜索</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={goback}><Icon name="ios-close" size={15} />
            </TouchableOpacity>
          </View> :
          <View style={styles.search}>
            <TouchableHighlight onPress={handleshuju}>
              <View style={styles.searchItem}><Text>数据中心</Text></View>
            </TouchableHighlight>
            <View style={styles.searchItem}><Text>健康状态</Text></View>
            <View style={styles.searchItem}><Text>厂商型号</Text></View>
            <TouchableHighlight onPress={handleShowSearch}>
              <View style={styles.searchItem} >
                <Icon name="ios-search-outline" size={12} />
              </View>
            </TouchableHighlight>
          </View>
        }
      </>
      <View style={styles.tagsty}>
        {[1, 2, 3].map(item =>
          <View style={styles.tagItem}>
            <View><Text numberOfLines={1}>1111111111231231231231231231231</Text></View>
            <View style={{ width: 15 }}>
              <TouchableOpacity
                onPress={handleDelTag}><Icon name="ios-close" size={15} />
              </TouchableOpacity>
            </View>
          </View>
        )}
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
        <View style={{ backgroundColor: 'blue' }}>
          {cascades && cascades.length > 0 ?
            <CascadePicker
              dataSource={cascades}
              cancel={handleCancel}
              confirm={handleConfirm}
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
    marginTop: StatusBar.currentHeight || 0,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 10,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 32,
  },
  footer: {
    flexDirection: 'row',
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  search: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  searchItem: {
    padding: 5,
    backgroundColor: 'green',
    borderRadius: 10
  },
  tagItem: {
    // backgroundColor: 'yellow',
    padding: 5,
    width: 100,
    marginRight: 10,
    flexWrap: 'nowrap',
    flexDirection: 'row',
  },
  tagsty: {
    fontSize: 5,
    flexWrap: 'nowrap',
    flexDirection: 'row',
  }
});