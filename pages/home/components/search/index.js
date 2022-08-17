import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity, StyleSheet,
  Dimensions, ScrollView
} from 'react-native';
import { Text, Header } from '@rneui/themed';
import { fetchApi, saveHistorySearchContent, getHistorySearchContent, removeHistorySearchContent, LoadingUtil } from '@utils'
import { getFontDp, getHeightDp, getWidthDp } from '@size';
import { colors } from '@config'
import { Empty, SearchBar } from '@components';
import Icon from 'react-native-vector-icons/Ionicons';
import { RenderFooter, JcRenderItem, GjRenderItem, ZcRenderItem, EnergyRenderItem } from '@components/RenderItems'
import { useDarkMode } from 'react-native-dynamic';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Count from '@/components/Count';

const FROM = {
  ZICHAN: 'zichan',
  JIANCE: 'jiance',
  GAOJING: 'gaojing',
  ENERGY: 'energy'
}

// const zichan jiance gaojing
export default (props) => {
  const { top, bottom } = useSafeAreaInsets();
  const { route: { params: { from } } } = props
  const navigation = useNavigation()
  const [inputv, setInputv] = useState('')
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)
  const [historyContent, setHistoryContent] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const isDarkMode = useDarkMode()
  const scrollRef = useRef(null)


  const renderItem = {
    zichan: ZcRenderItem,
    jiance: JcRenderItem,
    gaojing: GjRenderItem,
    energy: EnergyRenderItem
  }[from]

  const placeholder = {
    zichan: '资产名称/IP/序列号',
    jiance: '输入设备名称/序列号/IP',
    gaojing: "流水号/告警设备/设备IP/序列号",
    energy: '输入设备名称/序列号/IP',
  }[from]


  useEffect(() => {
    getHistorySearchContent(from).then(result => {
      if (result) {
        setHistoryContent(result.split(','))
      }
    })
  }, [inputv])

  const handleSearch = (searchv = '', type = '') => {//type标记翻页时才进行...,不然替换data
    LoadingUtil.showLoading()
    const getData = async () => {

      let url
      if (from === FROM.ZICHAN) {

        url = `/assetManagement/queryAssetsByCondition?page=${page}`
        if (searchv || inputv) {
          url += `&serialNum=${searchv || inputv}`
        }
        const res = await fetchApi({ url })
        setCount(res.count)
        type && setData([...data, ...res.data])
        !type && setData([...res.data])

      } else if (from === FROM.JIANCE) {

        url = `/assetManagement/queryAssetsByCondition?page=${page}&incorporateManagementStatus=1`
        if (searchv || inputv) {
          url += `&serialNum=${searchv || inputv}`
        }
        const res = await fetchApi({ url })
        setCount(res.count)
        type && setData([...data, ...res.data])
        !type && setData([...res.data])

      } else if (from === FROM.GAOJING) {

        url = `/warning/queryAllWarning?page=${page}&state=untreated`
        if (searchv || inputv) {
          url += `&warnContent=${searchv || inputv}`
        }
        const res = await fetchApi({ url })
        setCount(res.count)
        type && setData([...data, ...res.data])
        !type && setData([...res.data])

      } else if (from === FROM.ENERGY) {

        url = `/energy/analysis/statDeviceEnergyInfoList?page=${page}`
        if (searchv || inputv) {
          url += `&multiCondi=${searchv || inputv}`
        }
        const r = await fetchApi({ url })
        const res = r.data
        setCount(res.total)
        type && setData([...data, ...res.data])
        !type && setData([...res.data])

      }

      LoadingUtil.dismissLoading()
      setShowFoot(0)
      //   setPage(page)
      if (page === 1 && scrollRef?.current?.scrollToOffset) {
        scrollRef.current.scrollToOffset({ offset: 0 })
      }
    }
    getData()
  }

  useEffect(() => {
    if (inputv) {
      handleSearch('', 'page')
    }
  }, [page])

  const onEndReached = () => {
    console.log(page, count, 123)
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

  const onSubmitEditing = (input) => {
    if (input) {
      setPage(1)
      setCount(0)
      setData([])
      setShowFoot(0)
      setInputv(input)
      handleSearch(input)
      saveHistorySearchContent(from, input)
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
    setPage(1)
    setInputv(contentv)
    handleSearch(contentv)
  }

  const handleDeleteHis = () => {
    removeHistorySearchContent(from)
    setHistoryContent([])
  }

  return (
    <>
      <View style={styles.container}>
        <Header
          statusBarProps={{ backgroundColor: isDarkMode ? colors.greyheader : colors.pwhite }}

          ViewComponent={() => {
            return <View style={{
              paddingTop: top + getHeightDp(30), flexDirection: 'row', paddingLeft: getWidthDp(40), paddingBottom: getHeightDp(20),
              backgroundColor: isDarkMode ? colors.greyheader : colors.pwhite,
              zIndex: 1
            }}>
              <SearchBar
                value={inputv}
                onChangeText={v => setInputv(v)}
                placeholder={placeholder}
                onSubmitEditing={onSubmitEditing}
                handleClearInput={handleClearInput}
              />
              <TouchableOpacity
                onPress={() => {
                  handleClearInput()
                  navigation.goBack()
                }}>
                <View style={{
                  width: getWidthDp(80),
                  height: getHeightDp(60),
                  justifyContent: 'center',
                  alignItems: 'center'
                }}>
                  <Text style={styles.textColor}>取消</Text>
                </View>
              </TouchableOpacity>
            </View>

          }}

        />
        {(count > 0 || historyContent.length == 0) || inputv ?
          null :
          <View style={{
            width: '100%',
            position: 'absolute',
            top: getHeightDp(200),
            paddingLeft: getWidthDp(40),
            paddingRight: getWidthDp(40),
            zIndex: 2,
          }}>
            <View style={{
              width: '95%',
              marginBottom: getHeightDp(20),
              alignSelf: 'center',
              justifyContent: 'space-between',
              flexDirection: "row",
              alignItems: 'center'
            }}>
              <Text style={[styles.textHis, { color: isDarkMode ? colors.grey4 : colors.pblack, }]}>搜索历史</Text>
              <Icon onPress={handleDeleteHis} size={getFontDp(30)} name="trash-outline" style={{ color: isDarkMode ? colors.grey4 : colors.pblack, }} />
            </View>
            <ScrollView keyboardShouldPersistTaps={'always'} style={[{
              height: getHeightDp(132),
            }]}>
              <View style={{
                width: '95%',
                alignSelf: 'center',
                flexDirection: 'row',
                alignItems: 'center',
                flexWrap: 'wrap'
              }}>
                {historyContent
                  .slice(0, 10)
                  .map((content, index) =>
                    <TouchableOpacity key={index} onPress={() => handleSearchByHis(content)}>
                      <View style={{
                        padding: getHeightDp(5),
                        margin: '5%',
                        backgroundColor: isDarkMode ? colors.greysearch : colors.pwhite,
                        borderRadius: 5,
                        minWidth: getWidthDp(30),
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}>
                        <Text style={{ color: isDarkMode ? colors.grey4 : colors.grey1 }}>{content}</Text>
                      </View>
                    </TouchableOpacity>


                  )}
                {/* {
                 historyContent.length>3?(   <Icon
                    style={{ marginLeft: getWidthDp(5), color: 'black' }}
                    onPress={() => setIsOpen(!isOpen)}
                    size={20}
                    name={isOpen ? "chevron-up-sharp" : "chevron-down-sharp"}>
    
                  </Icon>):(null)   
                } */}

              </View>
            </ScrollView>
          </View>
        }

        {data.length === 0 ? (<Empty isBottom={false} />) : (<FlatList
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          onEndReached={onEndReached}
          ListHeaderComponent={<Count count={count} />}
          //   ListEmptyComponent={<Empty otherHeight={getHeightDp(150)} isBottom={false} />}
          onEndReachedThreshold={0.08}
          data={data}
          renderItem={({ item, index }, isDark = isDarkMode) => renderItem(item, isDark, index)}
          keyExtractor={item => item.id}
          ListFooterComponent={<RenderFooter showFoot={showFoot} />}
        />)}

      </View>
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  textHis: {
    fontSize: getFontDp(24),
    fontWeight: 'bold'
  },
  statusBarProps: {
    backgroundColor: colors.pwhite
  },
  containerStyle: {
    backgroundColor: colors.pwhite
  },
  textColor: {
    color: colors.feishu1,
    fontSize: getFontDp(30)
  }
})
