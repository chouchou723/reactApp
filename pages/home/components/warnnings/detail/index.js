import React, { useState, useRef } from 'react';
import { Text, Button, Header } from '@rneui/themed';
import {
  TextInput,
  View,
  Alert,
  Modal,
  ScrollView, StyleSheet, Platform
} from 'react-native';
import { ConfirmUtil, fetchApi, TopMessageUtil, WarnningsKeyToValue } from '@utils'
import { getHeightDp, getWidthDp, getFontDp } from '@size';
import { colors } from '@config'
import { DetailRenderItem } from '@components/RenderItems';
import Icon from 'react-native-vector-icons/Ionicons';
import { ColorSchemeProvider, useDarkMode } from 'react-native-dynamic';
import { WaterMarkViewCom } from '@components'
import { useSafeAreaInsets } from 'react-native-safe-area-context';


export default (props) => {
  const EnterRef = useRef()
  const [modalVisible, setModalVisible] = useState(false);
  const [errorInput, setErrorInput] = useState(false);
  const isDarkMode = useDarkMode()
  const [value, onChangeText] = React.useState('');
  const { route, navigation } = props
  const { top, bottom } = useSafeAreaInsets();
  const platform = global.os;
  console.log(route.params.item, 'route.params.item')
  const item = JSON.parse(route.params.item)
  const state = item?.state //untreated待处理 processe已处理 masked已屏蔽
  const {
    severity,
    message,
    createTime,
    warningType,
    id,
    ip,
    productNames,
    deviceType,
    warningTimes,
    manufacturer,
    handlingSuggestion,
    treatmentPlan
  } = item

  const data_list = [
    { name: '流水号', value: id },
    { name: '告警信息', value: message },
    { name: '告警处理建议', value: handlingSuggestion },
    { name: '告警等级', value: WarnningsKeyToValue[severity], color: colors[severity] },
    { name: '告警分类', value: warningType },
    { name: '告警设备IP', value: ip },
    { name: '告警设备名称', value: productNames },
    { name: '告警设备类型', value: deviceType },
    { name: '告警设备厂商', value: manufacturer },
    { name: '首次发生时间', value: createTime },
    { name: '重复次数', value: warningTimes || 0 },
    { name: '处理方案', value: treatmentPlan }
  ]

  const userNameInput = useRef(null);

  const blockAlarm = async () => {
    let formdata = new FormData();
    formdata.append("ruleName", '默认');
    formdata.append("warnId", id);
    formdata.append("effectiveDateType", 'allDay');
    formdata.append("effectiveTimeType", 'byDay');

    const res = await fetchApi({ url: '/warning/addUpdateShieldingRules', method: 'POST', data: formdata })

    if (res?.resultDesc === 'success') {
      TopMessageUtil.showLoading({ type: 'success', message: '屏蔽成功!', time: 4000 })
      //   Alert.alert('屏蔽成功！')
      navigation.navigate('warnnings', { opt: String(+new Date()) })
    } else {
      TopMessageUtil.showLoading({ type: 'error', message: res?.resultDesc, time: 4000 })

      //   Alert.alert(res?.resultDesc)
    }
    ConfirmUtil.closeModal();
  }
  const onPressLearnMore = () => {
    ConfirmUtil.showModal({
      title: '屏蔽告警',
      message: '确定要屏蔽该告警吗?',
      confirmBtnName: '确定',
      fnConfirm: blockAlarm,
      theme: isDarkMode
    })
    // Alert.alert(
    //   "提示",
    //   "确定要屏蔽吗?",
    //   [
    //     {
    //       text: "取消",
    //       onPress: () => console.log("Cancel Pressed"),
    //       style: "cancel"
    //     },
    //     {
    //       text: "确定", onPress: async () => {
    //         let formdata = new FormData();
    //         formdata.append("ruleName", '默认');
    //         formdata.append("warnId", id);
    //         formdata.append("effectiveDateType", 'allDay');
    //         formdata.append("effectiveTimeType", 'byDay');
    //         const res = await fetchApi({url:'/warning/addUpdateShieldingRules',method:'POST',data: formdata})
    //         if (res?.resultDesc === 'success') {
    //           Alert.alert('屏蔽成功！')
    //           navigation.navigate('warnnings', { opt: String(+new Date()) })
    //         } else {
    //           Alert.alert(res?.resultDesc)
    //         }
    //       }
    //     }
    //   ]
    // );
  }
  const cancelBlock = async () => {
    let formdata = new FormData();

    formdata.append("id", id);
    const res = await fetchApi({ url: '/warning/cancelMasked', method: 'POST', data: formdata })
    if (res?.resultDesc === 'success') {
      TopMessageUtil.showLoading({ type: 'success', message: '取消屏蔽成功!', time: 4000 })
      //   Alert.alert('取消屏蔽成功！')
      navigation.navigate('warnnings', { opt: String(+new Date()) })
    } else {
      TopMessageUtil.showLoading({ type: 'error', message: res?.resultDesc, time: 4000 })
      //   Alert.alert(res?.resultDesc)
    }
    ConfirmUtil.closeModal();
  }
  const jiepingbi = () => {
    ConfirmUtil.showModal({
      title: '取消屏蔽',
      message: '确定要取消屏蔽该告警吗?',
      confirmBtnName: '确定',
      fnConfirm: cancelBlock,
      theme: isDarkMode
    })
    // Alert.alert(
    //   "提示",
    //   "确定要取消屏蔽吗?",
    //   [
    //     {
    //       text: "取消",
    //       onPress: () => console.log("Cancel Pressed"),
    //       style: "cancel"
    //     },
    //     {
    //       text: "确定", onPress: 
    //     }
    //   ]
    // );
  }

  const submitProcess = async () => {
    if (!value) {
      setErrorInput(true)
      return
    }
    let formdata = new FormData();
    formdata.append("TreatmentPlan", value);
    formdata.append("id", id);
    let type = state === 'processed' ? 'update' : 'add'
    formdata.append("type", type);
    const res = await fetchApi({ url: '/warning/addTreatmentPlan', method: 'POST', data: formdata })
    if (res?.resultDesc === 'success') {
      setModalVisible(false);
      onChangeText('')
      TopMessageUtil.showLoading({ type: 'success', message: '处理成功!', time: 4000 });
      //   Alert.alert('处理成功！')
      navigation.navigate('warnnings', { opt: +new Date() })
    } else {
      TopMessageUtil.showLoading({ type: 'success', message: res?.resultDesc, time: 4000 });

      //   Alert.alert(res?.resultDesc)
    }
  }
  const onKeyPress = ({ nativeEvent }) => {
    EnterRef.current = nativeEvent.key
  }

  return (
    <WaterMarkViewCom>

      <View
        style={[styles.container]}>
        <ScrollView keyboardShouldPersistTaps={'always'}
          showsVerticalScrollIndicator={false}
          style={[styles.scrollViewSty]}>

          <DetailRenderItem
            data={state === 'processed' ? data_list : data_list.filter(item => item.name !== '处理方案')}
          />

          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
                onChangeText('')
                setModalVisible(false)
            }}
          >
            <View style={{ flex: 1, paddingTop: platform === 'ios' ? top : 0, }}>
              <Header
                backgroundColor={isDarkMode ? colors.greyheader : colors.pwhite}
                placement="center"
                rightComponent={
                  <Button
                    buttonStyle={{ width: getWidthDp(150) }}
                    type="clear"
                    titleStyle={{ color: colors.feishu1, fontWeight: 'bold', fontSize: getFontDp(30) }}
                    onPress={() => submitProcess()}
                    title="保存"
                  />
                }
                centerComponent={
                  <Button
                    type="clear"
                    title='处理建议'
                    titleStyle={{ color: isDarkMode ? colors.pwhite : colors.pblack, fontSize: getFontDp(34), marginTop: -getHeightDp(5) }}
                  />

                }
                leftComponent={
                  <Button
                    type="clear"
                    buttonStyle={{ width: getWidthDp(150) }}
                    onPress={() => {
                      onChangeText('')
                      setModalVisible(false)
                    }}
                    titleStyle={[styles.leftComponentTitleStyle, { fontSize: getFontDp(30) }]}
                    title="取消"
                  />
                }
              />

              {/* <View style={{
              backgroundColor: 'white',

              flex: 1
            }}> */}

              <View style={[styles.processInput, { backgroundColor: isDarkMode ? colors.dkGreyBgno : colors.pwhite, }]}>
                <TextInput
                  ref={userNameInput}
                  // placeholderTextColor={colors.primary}
                  selectionColor={colors.primary}
                  maxLength={200}
                  blurOnSubmit={false}
                  multiline
                  autoFocus
                  onKeyPress={onKeyPress}
                  style={[styles.adviceInput, {
                    borderColor: isDarkMode ? colors.bgwhitep9 : colors.grey5,
                    color: isDarkMode ? colors.pwhite : colors.pblack,
                  }]}
                  // onSubmitEditing={submitProcess}
                  onChangeText={text => {
                    text && setErrorInput(false);
                    if (EnterRef.current !== 'Enter') {
                      onChangeText(text);
                    }
                  }}
                  onSubmitEditing={() => userNameInput.current.blur()}
                  value={value}
                />
                {errorInput ? (<View><Text style={styles.tipError}>请输入处理建议</Text></View>) : (null)}

              </View>



              {/* </View> */}
            </View>
          </Modal>
        </ScrollView >

        <View style={[styles.scView, { paddingBottom: bottom * 0.5, backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite, }]}>
          {state === 'untreated' ?
            <>
              <Button
                onPress={() => setModalVisible(true)}
                containerStyle={styles.containerStyle1}
                buttonStyle={styles.untreatedBgColor}
                titleStyle={styles.titleStyle}
                iconContainerStyle={styles.iconContainerStyle}
                icon={
                  <Icon
                    style={{ marginRight: getWidthDp(10) }}
                    name='create-outline'
                    size={getFontDp(30)}
                    color={colors.pwhite}
                  />
                }
                title="处理"
              />
              <Button
                onPress={() => onPressLearnMore()}
                iconContainerStyle={styles.iconContainerStyle}
                buttonStyle={styles.untreatedRightBgColor}
                containerStyle={styles.containerStyle}
                titleStyle={styles.titleStyle}
                icon={
                  <Icon
                    style={{ marginRight: getWidthDp(10) }}
                    name='eye-off-outline'
                    size={getFontDp(30)}
                    color={colors.pwhite}
                  />
                }
                title="屏蔽"
              />
            </> : null
          }
          {state === 'processed' ?
            <Button
              onPress={() => setModalVisible(true)}
              containerStyle={styles.containerStyle}
              buttonStyle={styles.processedColor}
              titleStyle={styles.titleStyle}
              iconContainerStyle={styles.iconContainerStyle}
              icon={
                <Icon
                  style={{ marginRight: getWidthDp(10) }}
                  name='create-outline'
                  size={getFontDp(30)}
                  color={colors.pwhite}
                />
              }
              title="更新处理方案"
            /> : null
          }
          {state === 'masked' ?
            <Button
              onPress={() => jiepingbi()}
              containerStyle={styles.containerStyle}
              titleStyle={styles.titleStyle}
              buttonStyle={styles.maskedColor}

              icon={
                <Icon
                  style={{ marginRight: getWidthDp(10) }}
                  name='eye-outline'
                  size={getFontDp(30)}
                  color={colors.pwhite}
                />
              }
              title="取消屏蔽"
            /> : null
          }
        </View>
      </View>
    </WaterMarkViewCom>
  )
}
const styles = StyleSheet.create({
  containerStyle: {
    flex: 1,
    height: getHeightDp(60),

  },
  containerStyle1: {
    flex: 1,
    height: getHeightDp(60),
    marginRight: getWidthDp(40)
  },
  titleStyle: {
    fontSize: getFontDp(25)
  },
  iconContainerStyle: {
    alignItems: 'center',
    marginRight: 10,
    backgroundColor: colors.red
  },
  processInput: {
    flex: 5,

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
    marginTop: getHeightDp(40),

    height: getHeightDp(300),
    borderWidth: 1,
    paddingLeft: getWidthDp(20),
    paddingRight: getWidthDp(20),
  },
  scView: {
    width: '100%',
    paddingLeft: getWidthDp(40),
    paddingRight: getWidthDp(40),
    // paddingBottom: getHeightDp(40),
    height: getHeightDp(140),

    justifyContent: 'space-around',
    flexDirection: 'row',
    alignItems: 'center'
  },
  container: {
    flex: 1,
  },
  scrollViewSty: {
    flex: 1,

  },
  leftComponentTitleStyle: {
    color: colors.grey100
  },
  untreatedBgColor: {
    backgroundColor: colors.feishu1
  },
  untreatedRightBgColor: {
    backgroundColor: colors.critical
  },
  processedColor: {
    backgroundColor: colors.feishu1
  },
  maskedColor: {
    backgroundColor: colors.ok
  },
  handlingSuggestionsTitleStyle: {

  }
})