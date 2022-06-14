import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  TouchableHighlight,
  View,
  TextInput,
  Dimensions
} from 'react-native';
import { getFetch, postFetch } from '../../../../utils'
import { Text, Overlay, Button } from 'react-native-elements';
import { SwipeListView } from 'react-native-swipe-list-view';
import { getHeightDp, getWidthDp } from '../../../../size';

export default function SwipeListViewCom(props) {
  const { navigation, guid } = props
  const [visible, setVisible] = useState(false);
  const [value, onChangeText] = useState('')
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)
  const [curRowMap, setcurRowMap] = useState('')
  const [curRowKey, setcurRowKey] = useState('')
  // const opt = false

  const onRowDidOpen = rowKey => {
    console.log('This row opened', rowKey);
  };

  const toggleOverlay = () => {
    setVisible(!visible);
  };


  const colors = {
    Critical: "red",
    Warning: "#DAA520",
    Minor: "#FFDAB9",
  }
  const renderItem = data => (
    <TouchableHighlight
      onPress={() => console.log('You touched me')}
      style={styles.rowFront}
      underlayColor={'#AAA'}
    >
      <View style={{
        justifyContent: 'space-around',
        height: 50,
        //  width: Dimensions.get('window').width * 0.98,
        // backgroundColor: 'yellow',
        //  alignSelf: 'center'
      }
      }>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{
            backgroundColor: colors[data?.item?.severity],
            padding: 3,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 6
          }}>
            <Text style={{
              color: 'white',
              fontSize: 12
            }}>{
                {
                  Critical: "严重",
                  Warning: "警告",
                  Minor: "轻微",
                }[data?.item?.severity]
              }</Text>
          </View>
          <Text numberOfLines={1}>{data?.item?.message}</Text>
        </View>

        <View>
          <Text style={{ fontSize: 12, color: '#888888' }}>{data?.item?.createTime}</Text>
        </View>
      </View>
    </TouchableHighlight>
  );

  const renderHiddenItem = (data, rowMap) => (
    <View style={styles.rowBack}>
      <Text>Left</Text>
      <TouchableOpacity
        style={[styles.backRightBtn, styles.backRightBtnLeft]}
        onPress={() => closeRow(rowMap, data.item.id)}
      >
        <Text style={styles.backTextWhite}>屏蔽</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.backRightBtn, styles.backRightBtnRight]}
        onPress={() => deleteRow(rowMap, data.item.id)}
      >
        <Text style={styles.backTextWhite}>处理</Text>
      </TouchableOpacity>
    </View>
  );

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

  const deviceGuid = guid
  const handleSearch = (init) => {
    const getData = async () => {
      let url = `/warning/showAllWarningByPage?state=untreated&page=${page}`
      if (deviceGuid) {
        url += `&deviceGuid=${deviceGuid}`
      }
      const res = await getFetch(url, navigation)
      console.log('res--', res)
      setCount(res.count)
      setData(page === 1 ? res.data : [...data, ...res.data])
      setShowFoot(0)
      setPage(init ? 1 : page)
    }
    getData()
  }

  // useEffect(() => {
  //   if (opt) {
  //     if (page !== 1) {
  //       setPage(1)
  //     }
  //     if (page === 1) {
  //       handleSearch(true)
  //     }
  //   }
  // }, [opt])

  useEffect(() => {
    handleSearch(false)
  }, [page])

  const closeRow = async (rowMap, rowKey) => {
    const url = '/warning/addUpdateShieldingRules'
    let formdata = new FormData();
    formdata.append("warnId", rowKey);
    formdata.append("ruleName", '默认');
    formdata.append("effectiveDateType", 'allDay');
    formdata.append("effectiveTimeType", 'byDay');
    const res = await postFetch(url, formdata, navigation)
    if (res?.resultCode === 0) {
      if (rowMap[rowKey]) {
        rowMap[rowKey].closeRow();
      }
      const newData = [...data];
      const prevIndex = data.findIndex(item => item.id === rowKey);
      newData.splice(prevIndex, 1);
      setData(newData);
      // handleSearch(true)
    }
  };

  const handleChuli = async () => {
    const url = '/warning/addTreatmentPlan'
    let formdata = new FormData();
    formdata.append("TreatmentPlan", value);
    formdata.append("type", 'add');
    formdata.append("id", curRowKey);

    const res = await postFetch(url, formdata, navigation)
    if (res?.resultCode === 0) {
      onChangeText('')
      if (curRowMap[curRowKey]) {
        curRowMap[curRowKey].closeRow();
      }
      const newData = [...data];
      const prevIndex = data.findIndex(item => item.id === curRowKey);
      newData.splice(prevIndex, 1);
      setData(newData);
      // handleSearch(true)
    }
  }

  const deleteRow = (rowMap, rowKey) => {
    setVisible(true)
    setcurRowMap(rowMap)
    setcurRowKey(rowKey)
  };

  const handleCancle = () => {
    onChangeText('')
    setVisible(false);
  }

  const handleOk = () => {
    handleChuli()
    setVisible(false);
  }

  return (
    <View style={styles.container}>
      <Overlay isVisible={visible} onBackdropPress={toggleOverlay}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: 250
        }}>
          <Button
            title="取消"
            type="clear"
            onPress={handleCancle}

          />
          <Text>处理方案</Text>
          <Button
            title="确认"
            type="clear"
            onPress={handleOk}
          />
        </View>
        <View
          style={{
            // backgroundColor: value,
            borderColor: '#000000',
            borderWidth: 1,
          }}>

          <TextInput
            multiline
            numberOfLines={5}
            editable
            maxLength={100}
            onChangeText={onChangeText}
            value={value}
          />
        </View>

      </Overlay>
      <SwipeListView
        data={data}
        renderItem={renderItem}
        renderHiddenItem={renderHiddenItem}
        leftOpenValue={75}
        rightOpenValue={-150}
        previewRowKey={'0'}
        previewOpenValue={-40}
        previewOpenDelay={300}
        onRowDidOpen={onRowDidOpen}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.08}
        keyExtractor={item => item.id}
        ListFooterComponent={renderFooter}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
  },
  backTextWhite: {
    color: '#FFF',
  },
  rowFront: {
    // alignItems: 'center',
    backgroundColor: 'white',
    borderBottomColor: '#DDDDDD',
    borderBottomWidth: 1,
    justifyContent: 'center',
    height: 60,
    padding: 15
  },
  rowBack: {
    height: 60,
    alignItems: 'center',
    backgroundColor: '#DDD',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 15,
  },
  backRightBtn: {
    alignItems: 'center',
    bottom: 0,
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    width: 75,
  },
  backRightBtnLeft: {
    backgroundColor: 'blue',
    right: 75,
  },
  backRightBtnRight: {
    backgroundColor: 'red',
    right: 0,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
});