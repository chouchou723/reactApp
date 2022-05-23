import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TouchableHighlight
} from 'react-native';
import { Text, Badge, Card, Header, Chip } from 'react-native-elements';
import { getFetch, saveHistorySearchContent, getHistorySearchContent } from '../../../../utils'
import { hdp } from '../../../../size';
import colors from '../../../config/colors'
import Empty from '../../../components/Empty';
import SearchBar from '../../../components/SearchBar';
import AsyncStorage from '@react-native-community/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';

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

export default (props) => {
  const { navigation } = props
  const [inputv, setInputv] = useState('')
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)
  const [historyContent, setHistoryContent] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    getHistorySearchContent('zichanHistorySearch').then(result => {
      console.log('result--', result)
      setHistoryContent(result.split(','))
    })
  }, [])

  const handleSearch = (searchv = '') => {
    const getData = async () => {
      let url = `/assetManagement/queryAssetsByCondition?page=${page}`
      if (searchv || inputv) {
        url += `&serialNum=${searchv || inputv}`
      }
      console.log('url', url)
      const res = await getFetch(url, navigation)

      setCount(res.count)
      setData([...data, ...res.data])
      setShowFoot(0)
      setPage(page)
    }
    getData()
  }

  useEffect(() => {
    if (inputv) {
      handleSearch()
    }
  }, [page])

  const handleGoDetail = (gid) => {
    navigation.navigate('zichan_details', { guid: gid })
  }

  const renderItem = (renderProps) => {
    const { manufacturer, deviceName, healthStatus = '', ip, serialNum, joinDeviceType, guid } = renderProps.item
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
            <Text style={{ color: colors.grey1 }}>IP:&nbsp;{ip}</Text>
            <Text style={{ color: colors.grey1 }}>序列号:&nbsp;{serialNum}</Text>
            <Text style={{ color: colors.grey1 }}>厂商型号:&nbsp;{manufacturer}</Text>
          </View>
        </Card>
      </TouchableOpacity>

    );
  }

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

  const onSubmitEditing = () => {
    if (inputv) {
      handleSearch()
      saveHistorySearchContent('zichanHistorySearch', inputv)
    }
  }

  const handleClearInput = () => {
    setInputv('')
    setPage(1)
    setCount(0)
    setData([])
    setShowFoot(0)
  }

  const handleSearchByHis = (contentv) => {
    handleSearch(contentv)
    setInputv(contentv)
  }

  return (
    <>
      <View style={{
        backgroundColor: colors.bg1,
        flex: 1
      }}>
        <Header
          statusBarProps={{ backgroundColor: '#fff' }}
          containerStyle={{ backgroundColor: '#fff' }}
          centerComponent={
            <SearchBar
              value={inputv}
              onChangeText={v => setInputv(v)}
              onSubmitEditing={onSubmitEditing}
              handleClearInput={handleClearInput}
            />}
        />
        {count > 0 ?
          null :
          <View style={{
            margin: 10,
            position: 'absolute',
            top: 80,
            zIndex: 2
          }}>
            <Text style={{ marginLeft: 5 }}>搜索历史</Text>

            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              flexWrap: 'wrap'
            }}>
              {historyContent
                .slice(0, isOpen ? historyContent.length - 1 : 5)
                .map(content =>
                  <TouchableOpacity onPress={() => handleSearchByHis(content)}>
                    <View style={{
                      margin: 5,
                      padding: 5,
                      backgroundColor: colors.grey4,
                      borderRadius: 10,
                      minWidth: 30,
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}>
                      <Text style={{ color: colors.grey1 }}>{content}</Text>
                    </View>
                  </TouchableOpacity>


                )}
              {isOpen ?
                <Icon onPress={() => setIsOpen(!isOpen)} size={20} name="chevron-up-sharp"></Icon> :
                <Icon onPress={() => setIsOpen(!isOpen)} size={20} name="chevron-down-sharp"></Icon>
              }

            </View>

          </View>
        }


        <FlatList
          showsVerticalScrollIndicator={false}
          onEndReached={onEndReached}
          ListEmptyComponent={<Empty isBottom={false} />}
          onEndReachedThreshold={0.08}
          data={data}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          ListFooterComponent={renderFooter}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    height: hdp(20),
    justifyContent: 'center',
  },
});