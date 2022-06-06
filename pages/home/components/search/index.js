import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { Text, Badge, Card, Header, Chip } from 'react-native-elements';
import { getFetch, saveHistorySearchContent, getHistorySearchContent, removeHistorySearchContent, LoadingUtil } from '../../../../utils'
import { hdp } from '../../../../size';
import colors from '../../../config/colors'
import Empty from '../../../components/Empty';
import SearchBar from '../../../components/SearchBar';
import Icon from 'react-native-vector-icons/Ionicons';

import zcRenderItem from '../../../components/RenderItems/zcRenderItem'
import jcRenderItem from '../../../components/RenderItems/jcRenderItem'
import gjRenderItem from '../../../components/RenderItems/gjRenderItem'

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const FROM = {
  ZICHAN: 'zichan',
  JIANCE: 'jiance',
  GAOJING: 'gaojing'
}

// const zichan jiance gaojing
export default (props) => {
  const { navigation, route: { params: { from } } } = props

  const [inputv, setInputv] = useState('')
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)
  const [historyContent, setHistoryContent] = useState([])
  const [isOpen, setIsOpen] = useState(false)


  const renderItem = {
    zichan: zcRenderItem,
    jiance: jcRenderItem,
    gaojing: gjRenderItem
  }[from]

  const placeholder = {
    zichan: '资产名称/IP/序列号',
    jiance: '输入设备名称/序列号/IP',
    gaojing: "流水号/告警设备/设备IP/序列号"
  }[from]


  useEffect(() => {
    getHistorySearchContent(from).then(result => {
      setHistoryContent(result.split(','))
    })
  }, [])

  const handleSearch = (searchv = '') => {
    const getData = async () => {
      let url
      if (from === FROM.ZICHAN) {
        url = `/assetManagement/queryAssetsByCondition?page=${page}`
        if (searchv || inputv) {
          url += `&serialNum=${searchv || inputv}`
        }
      } else if (from === FROM.JIANCE) {

        url = `/assetManagement/queryAssetsByCondition?page=${page}&incorporateManagementStatus=1`
        if (searchv || inputv) {
          url += `&serialNum=${searchv || inputv}`
        }
      } else if (from === FROM.GAOJING) {

        url = `/warning/queryAllWarning?page=${page}`
        if (searchv || inputv) {
          url += `&warnContent=${searchv || inputv}`
        }
      }


      LoadingUtil.showLoading()
      const res = await getFetch(url, navigation)
      LoadingUtil.dismissLoading()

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

  const onEndReached = () => {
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
      saveHistorySearchContent(from, inputv)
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

  const handleDeleteHis = () => {
    removeHistorySearchContent(from)
    setHistoryContent([])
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
              placeholder={placeholder}
              onSubmitEditing={onSubmitEditing}
              handleClearInput={handleClearInput}
            />}
        />
        {count > 0 ?
          null :
          <View style={{
            width: '100%',
            //  margin: 10,
            position: 'absolute',
            top: 80,
            zIndex: 2
          }}>
            <View style={{
              width: '95%',
              marginBottom: 5,
              alignSelf: 'center',
              justifyContent: 'space-between',
              flexDirection: "row",
              alignItems: 'center'
            }}>
              <Text>搜索历史</Text>
              <Icon onPress={handleDeleteHis} size={20} name="trash-outline" style={{ color: 'black' }} />
            </View>

            <View style={{
              width: '95%',
              alignSelf: 'center',
              flexDirection: 'row',
              alignItems: 'center',
              flexWrap: 'wrap'
            }}>
              {historyContent
                .slice(0, isOpen ? historyContent.length - 1 : 5)
                .map((content, index) =>
                  <TouchableOpacity key={index} onPress={() => handleSearchByHis(content)}>
                    <View style={{
                      padding: 5,
                      margin: '5%',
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
                <Icon style={{ marginLeft: 5, color: 'black' }} onPress={() => setIsOpen(!isOpen)} size={20} name="chevron-up-sharp"></Icon> :
                <Icon style={{ marginLeft: 5, color: 'black' }} onPress={() => setIsOpen(!isOpen)} size={20} name="chevron-down-sharp"></Icon>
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