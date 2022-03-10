import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet
} from 'react-native';

const FlatListRoll = ({
  renderItem,
  opt,
  arguments = [],
  names = [],
  cur_url = ''
}) => {

  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)

  const handleSearch = (init) => {
    const getData = async () => {

      let url = cur_url //`/assetManagement/queryAssetsByCondition?page=${page}`
      arguments.forEach(value => {
        url += `&${[value]}=${value}`
      })
      // if (productName) {
      //   url += `&productName=${productName}`
      // }
      // if (assetStatus) {
      //   url += `&assetStatus=${assetStatus}`
      // }
      // if (deviceType) {
      //   url += `&deviceType=${deviceType}`
      // }
      // if (searchText) {
      //   url += `&serialNum=${searchText}`
      // }
      console.log('url', url)
      const res = await getFetch(url, navigation)

      setCount(res.count)
      setData(page === 1 ? res.data : [...data, ...res.data])
      setShowFoot(0)
      setPage(init ? 1 : page)
    }
    getData()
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
  }, [...names])

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.08}
      data={data}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      ListFooterComponent={renderFooter}
    // onScroll={ref.current.animatedEvent}
    />
  )
}

export default FlatListRoll

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    height: pTx(100),
    justifyContent: 'center',
  },
})