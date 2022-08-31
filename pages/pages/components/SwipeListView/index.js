import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  //   TouchableHighlight,
  View, RefreshControl,
  TextInput,
  Platform
} from 'react-native';
import { fetchApi, TopMessageUtil, ConfirmUtil } from '@utils'
import { Text, Overlay, Button } from '@rneui/themed';
import { SwipeListView } from 'react-native-swipe-list-view';
import Empty from '@components/Empty';
import { getHeightDp, getWidthDp, getFontDp } from '@size';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '@config';
import { navigate } from '../../../../RootNavigation';
import { useDarkMode } from 'react-native-dynamic';
import Count from '@/components/Count';


export default function SwipeListViewCom({ guid, setRefreshurl }) {

  const [visible, setVisible] = useState(false);
  const [value, onChangeText] = useState('')
  const [errorInput, setErrorInput] = useState(false);

  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [data, setData] = useState([])
  const [showFoot, setShowFoot] = useState(0)
  const [curRowMap, setcurRowMap] = useState('')
  const [curRowKey, setcurRowKey] = useState('')
  // const opt = false
  const isDarkMode = useDarkMode()
  const [isrefresh, setIsrefresh] = useState(false)

  const EnterRef = useRef()

  const onRowDidOpen = rowKey => {
    console.log('This row opened', rowKey);
  };

  const toggleOverlay = () => {
    if (curRowMap[curRowKey]) {
      curRowMap[curRowKey].closeRow();
    }
    onChangeText('');
    setVisible(!visible);
  };

  const wcolors = {
    Critical: colors.critical,
    Warning: colors.warning,
    Minor: colors.minor,
  }
  //   const colors = {
  //     Critical: "red",
  //     Warning: "#DAA520",
  //     Minor: "#FFDAB9",
  //   }
  const renderItem = data => (
    <View
      activeOpacity={0.6}
      underlayColor={colors.pwhite}
      onPress={() => navigate('warnDetails', { item: JSON.stringify(data.item) })}
      style={[styles.rowFront, {
        backgroundColor: isDarkMode ? colors.dkGreyBgno : colors.pwhite,
        borderBottomColor: isDarkMode ? colors.grey500 : colors.underlayColor,
      }]}
    >
      <View style={{ alignItems: 'flex-start', backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite }}>
        {/* <View style={{
            backgroundColor: wcolors[data?.item?.severity],
            paddingLeft:getWidthDp(15),
            paddingRight:getWidthDp(15),
            paddingTop:getHeightDp(5),
            paddingBottom:getHeightDp(5),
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
          </View> */}
        {/* <View>    
          <Text>({data?.item?.id})</Text>
          </View>
          <View>    
          <Text>{data?.item?.message}</Text>
          </View> */}
        <View style={styles.idView}>
          <Icon style={{ marginLeft: -getWidthDp(2) }} name="information-circle-sharp" size={getFontDp(40)} color={colors.blue} />


          <Text style={[styles.idLabel, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>{data?.item?.id}</Text>
        </View>
        <View style={styles.messageView}>
          <Icon name="alert-circle-outline" size={getFontDp(36)} color={wcolors[data?.item?.severity]} />
          <Text numberOfLines={3}
            style={[styles.textColor, { color: isDarkMode ? colors.grey5 : colors.grey500 }]}>{data?.item?.message}</Text>
        </View>
        <View style={styles.timeView}>
          <Icon name="time-outline" size={getFontDp(36)} color={colors.grey3} />
          <Text style={[styles.labelColor, { color: isDarkMode ? colors.grey4 : colors.grey3 }]}>{data?.item?.createTime}</Text>


        </View>

        {/* <View>
          <Text style={{ fontSize: 12, color: '#888888' }}>{data?.item?.createTime}</Text>
        </View> */}
      </View>
    </View>
  );

  const renderHiddenItem = (data, rowMap) => (

    <View style={[styles.rowBack, { backgroundColor: isDarkMode ? colors.dkGreyBg : colors.underlayColor, }]}>
      {/* <Text>Left</Text> */}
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
          <Text style={styles.footerColor}>没有更多数据了</Text>
        </View>
      );
    } else if (showFoot === 2) {
      return (
        <View style={styles.footer}>
          <Text style={styles.footerColor}>正在加载更多数据...</Text>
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
      const res = await fetchApi({ url })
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
    if (guid) {
      handleSearch(false)
    }
  }, [page, guid])
  const jiepingbi = async (rowMap, rowKey) => {

    const url = '/warning/addUpdateShieldingRules'
    let formdata = new FormData();
    formdata.append("warnId", rowKey);
    formdata.append("ruleName", '默认');
    formdata.append("effectiveDateType", 'allDay');
    formdata.append("effectiveTimeType", 'byDay');
    const res = await fetchApi({ url, method: "POST", data: formdata })
    if (res?.resultCode === 0) {
      if (rowMap[rowKey]) {
        rowMap[rowKey].closeRow();
      }
      setRefreshurl(+(new Date()))
      TopMessageUtil.showLoading({ type: 'success', message: '屏蔽成功!', time: 4000 });
      const newData = [...data];
      const prevIndex = data.findIndex(item => item.id === rowKey);
      newData.splice(prevIndex, 1);
      setData(newData);
      // handleSearch(true)
    } else {
      TopMessageUtil.showLoading({ type: 'error', message: res?.resultDesc, time: 4000 })

    }
    ConfirmUtil.closeModal();
  }
  const closeRowOne = (rowMap, rowKey) => {
    if (rowMap[rowKey]) {
      rowMap[rowKey].closeRow();
    }
  };
  const closeRow = (rowMap, rowKey) => {//屏蔽
    ConfirmUtil.showModal({
      title: '屏蔽告警',
      message: '确定要屏蔽该告警吗?',
      confirmBtnName: '确定',
      fnConfirm: jiepingbi,
      theme: isDarkMode,
      cb: closeRowOne,
      para: [rowMap, rowKey]
    })



  };

  const handleChuli = async () => {
    if (!value) {
      setErrorInput(true)
      return
    }
    const url = '/warning/addTreatmentPlan'
    let formdata = new FormData();
    formdata.append("TreatmentPlan", value);
    formdata.append("type", 'add');
    formdata.append("id", curRowKey);

    const res = await fetchApi({ url, method: 'POST', data: formdata })
    if (res?.resultCode === 0) {
      onChangeText('')
      if (curRowMap[curRowKey]) {
        curRowMap[curRowKey].closeRow();
      }
      TopMessageUtil.showLoading({ type: 'success', message: '处理成功!', time: 4000 });
      setRefreshurl(+(new Date()))
      setVisible(false);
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
    if (curRowMap[curRowKey]) {
      curRowMap[curRowKey].closeRow();
    }
    onChangeText('')
    setVisible(false);
  }

  const handleOk = () => {
    handleChuli()

  }

  const onKeyPress = ({ nativeEvent }) => {
    EnterRef.current = nativeEvent.key
  }

  return (
    <View style={styles.container}>

      <Overlay
        isVisible={visible}
        statusBarTranslucent
        // onBackdropPress={toggleOverlay}
        backdropStyle={{backgroundColor:colors.dkGreyBg}}
        overlayStyle={[{
          padding: 0,
          backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite,
          paddingBottom: getHeightDp(40),

        },
        global.os == "ios" ? { marginTop: -getHeightDp(300) } : {marginTop: -getHeightDp(100)}
        ]}
      >
        <View style={[styles.operationView,
        {
          backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite,
        }
        ]}>
          <Button
            title="取消"
            type="clear"
            titleStyle={[styles.leftComponentTitleStyle, { fontSize: getFontDp(30) }]}
            onPress={handleCancle}

          />
          <Text style={{ color: isDarkMode ? colors.pwhite : colors.pblack, fontSize: getFontDp(34) }}>处理方案</Text>
          <Button
            title="保存"
            type="clear"
            onPress={handleOk}
            titleStyle={[{ fontSize: getFontDp(30), color: colors.feishu1, fontWeight: 'bold' }]}
          />
        </View>

        <View style={[styles.processInput, { backgroundColor: isDarkMode ? colors.dkGreyBgno : colors.pwhite, }]}>
          <TextInput
            onKeyPress={onKeyPress}
            // placeholderTextColor={colors.primary}
            selectionColor={colors.primary}
            numberOfLines={10}
            maxLength={200}
            autoFocus
            multiline
            style={[styles.adviceInput, {
              borderColor: isDarkMode ? colors.bgwhitep9 : colors.grey5,
              color: isDarkMode ? colors.pwhite : colors.pblack
            }]}
            // onSubmitEditing={handleChuli}
            onChangeText={text => {
              text && setErrorInput(false);
              if (EnterRef.current !== 'Enter') {
                onChangeText(text);
              }
            }}
            value={value}
          />
          {errorInput ? (<View><Text style={styles.tipError}>请输入处理建议</Text></View>) : (null)}

        </View>

      </Overlay >

      {data.length === 0 ? (<Empty isBottom={false} />) : (<SwipeListView
        data={data}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            title="正在加载中……"
            colors={[colors.blue200, colors.blue]}
            refreshing={isrefresh}
            onRefresh={() => {
              handleSearch(true)
            }}
          />
        }
        ListHeaderComponent={<Count count={count} type="info" />}
        renderHiddenItem={renderHiddenItem}
        leftOpenValue={75}
        rightOpenValue={-75}
        stopRightSwipe={-75}
        stopLeftSwipe={75}
        // previewRowKey={'0'}
        // previewOpenValue={-10}
        // previewOpenDelay={3000}
        onRowDidOpen={onRowDidOpen}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.08}
        keyExtractor={item => item.id}
        ListFooterComponent={renderFooter}
      // ListEmptyComponent={<Empty isBottom={false} />}
      />)}

    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backTextWhite: {
    color: colors.pwhite,
  },
  rowFront: {
    // alignItems: 'center',
    borderBottomWidth: 1,
    justifyContent: 'center',
    // height:getHeightDp(150),
    paddingLeft: getWidthDp(50),
    paddingRight: getWidthDp(50),
    paddingTop: getHeightDp(20),
    paddingBottom: getHeightDp(20),
  },
  rowBack: {
    height: 60,
    alignItems: 'center',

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
    backgroundColor: colors.critical,
    left: 0,
  },
  backRightBtnRight: {
    backgroundColor: colors.feishu1,
    right: 0,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: getHeightDp(20),
  },
  footerColor: {
    color: colors.grey100
  },
  timeView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: getHeightDp(5)
  },
  messageView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: getWidthDp(30),
    marginBottom: getHeightDp(10)
  },
  textColor: {

    fontWeight: 'bold',
    fontSize: getFontDp(30),
    marginLeft: getWidthDp(20)
  },
  labelColor: {
    fontSize: getFontDp(30),
    marginLeft: getWidthDp(20),
  },
  idView: {
    flexDirection: 'row',
    marginBottom: getHeightDp(15)
  },
  idLabel: {
    marginLeft: getWidthDp(20),
    fontSize: getFontDp(30),
  },
  operationView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    width: getWidthDp(680),
    height: getHeightDp(100),
    paddingLeft: getWidthDp(20),
    paddingRight: getWidthDp(20),

  },
  textInputView: {
    // backgroundColor: value,
    marginLeft: getWidthDp(40),
    marginRight: getWidthDp(40),
    borderWidth: 1,
    height: getHeightDp(300)
  },
  leftComponentTitleStyle: {
    color: colors.grey100
  },
  processInput: {
    height: getHeightDp(320),
    paddingLeft: getWidthDp(30),
    paddingRight: getWidthDp(30),
  },
  tipError: {
    paddingLeft: getWidthDp(30),
    marginTop: getHeightDp(10),
    color: colors.critical
  },
  adviceInput: {
    textAlignVertical: 'top',
    marginLeft: getHeightDp(20),
    marginRight: getHeightDp(20),
    marginTop: getHeightDp(20),

    height: getHeightDp(280),
    borderWidth: 1,
    paddingLeft: getWidthDp(20),
    paddingRight: getWidthDp(20),
    width: getWidthDp(600),
    alignSelf: 'center'
  },
});
