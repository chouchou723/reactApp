import React, { useState } from 'react';
import { Text, Button, Header } from 'react-native-elements';
import {
  TextInput,
  View,
  Alert,
  Modal,
  ScrollView
} from 'react-native';
import { postFetch, WarnningsColors, WarnningsKeyToValue } from '../../../../../utils'
import { getHeightDp, getWidthDp, getFontDp } from '../../../../../size';
import colors from '../../../../config/colors'
import DetailRenderItem from '../../../../components/RenderItems/DetailRenderItem';
import Icon from 'react-native-vector-icons/Ionicons';

const containerStyle = {
  width: getWidthDp(280),
  height: getHeightDp(60)
}

const titleStyle = {
  fontSize: getFontDp(25)
}

const iconContainerStyle = {
  alignItems: 'center',
  marginRight: 10,
  backgroundColor: 'red'
}

export default (props) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [value, onChangeText] = React.useState('');
  const { route, navigation } = props
  const { item } = route.params.item
  const state = item?.state //untreated待处理 processe已处理 masked已屏蔽

  const onPressLearnMore = () => {
    Alert.alert(
      "提示",
      "确定要屏蔽吗?",
      [
        {
          text: "取消",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel"
        },
        {
          text: "确定", onPress: async () => {
            let formdata = new FormData();
            formdata.append("ruleName", '默认');
            formdata.append("warnId", id);
            formdata.append("effectiveDateType", 'allDay');
            formdata.append("effectiveTimeType", 'byDay');
            const res = await postFetch('/warning/addUpdateShieldingRules', formdata, navigation)
            if (res?.resultDesc === 'success') {
              Alert.alert('屏蔽成功！')
              navigation.navigate('warnnings', { opt: String(+new Date()) })
            } else {
              Alert.alert(res?.resultDesc)
            }
          }
        }
      ]
    );
  }
  const jiepingbi = () => {
    Alert.alert(
      "提示",
      "确定要取消屏蔽吗?",
      [
        {
          text: "取消",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel"
        },
        {
          text: "确定", onPress: async () => {
            let formdata = new FormData();

            formdata.append("id", id);
            const res = await postFetch('/warning/cancelMasked', formdata, navigation)
            if (res?.resultDesc === 'success') {
              Alert.alert('取消屏蔽成功！')
              navigation.navigate('warnnings', { opt: String(+new Date()) })
            } else {
              Alert.alert(res?.resultDesc)
            }
          }
        }
      ]
    );
  }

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
    handlingSuggestion
  } = item

  const data_list = [
    { name: '流水号', value: id },
    { name: '告警信息', value: message },
    { name: '告警处理建议', value: handlingSuggestion },
    { name: '告警等级', value: WarnningsKeyToValue[severity], color: WarnningsColors[severity] },
    { name: '告警分类', value: warningType },
    { name: '告警设备IP', value: ip },
    { name: '告警设备名称', value: productNames },
    { name: '告警设备类型', value: deviceType },
    { name: '告警设备厂商', value: manufacturer },
    { name: '首次发生时间', value: createTime },
    { name: '重复次数', value: warningTimes || 0 },
  ]

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bg1
      }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
          backgroundColor: colors.bg1
        }}>

        <DetailRenderItem
          data={data_list}
        />

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}
        >
          <View style={{ flex: 1 }}>


            <Header
              backgroundColor='#fff'
              placement="center"
              leftComponent={
                <Button
                  type="clear"
                  onPress={async () => {
                    let formdata = new FormData();
                    formdata.append("TreatmentPlan", value);
                    formdata.append("id", id);
                    formdata.append("type", 'add');
                    const res = await postFetch('/warning/addTreatmentPlan', formdata, navigation)
                    if (res?.resultDesc === 'success') {
                      setModalVisible(false);
                      onChangeText('')
                      Alert.alert('处理成功！')
                      navigation.navigate('warnnings', { opt: +new Date() })
                      setV
                    } else {
                      Alert.alert(res?.resultDesc)
                    }
                  }}
                  title="确定"
                />
              }
              centerComponent={
                <Button
                  type="clear"
                  title='处理建议'
                  titleStyle={{
                    color: 'black'
                  }}
                />

              }
              rightComponent={
                <Button
                  type="clear"
                  onPress={() => {
                    setModalVisible(false);
                  }}
                  title="取消"
                />
              }
            />

            <View style={{
              backgroundColor: 'white',
              flex: 1
            }}>

              <View style={{ flex: 5 }}>
                <TextInput
                  // placeholderTextColor={colors.primary}
                  selectionColor={colors.primary}
                  numberOfLines={10}
                  maxLength={200}
                  autoFocus
                  multiline
                  style={{
                    textAlignVertical: 'top',
                    margin: getHeightDp(10),
                    borderColor: colors.grey5,
                    borderWidth: 1
                  }}
                  onChangeText={text => onChangeText(text)}
                  value={value}
                />
              </View>


            </View>
          </View>
        </Modal>
      </ScrollView >
      <View style={{
        width: '100%',
        height: getHeightDp(100),
        backgroundColor: '#fff',
        justifyContent: 'space-around',
        flexDirection: 'row',
        alignItems: 'center'
      }}>
        {state === 'untreated' ?
          <>
            <Button
              onPress={() => setModalVisible(true)}
              containerStyle={containerStyle}
              titleStyle={titleStyle}
              iconContainerStyle={iconContainerStyle}
              icon={
                <Icon
                  style={{ marginRight: getWidthDp(10) }}
                  name='desktop-outline'
                  size={15}
                  color="#fff"
                />
              }
              title="处理"
            />
            <Button
              onPress={() => onPressLearnMore()}
              buttonStyle={{
                backgroundColor: colors.grey4
              }}
              iconContainerStyle={iconContainerStyle}
              containerStyle={containerStyle}
              titleStyle={titleStyle}
              icon={
                <Icon
                  style={{ marginRight: getWidthDp(10) }}
                  name='eye-off-outline'
                  size={15}
                  color="#fff"
                />
              }
              title="屏蔽"
            />
          </> : null
        }
        {state === 'masked' ?
          <Button
            onPress={() => jiepingbi()}
            containerStyle={containerStyle}
            titleStyle={titleStyle}

            icon={
              <Icon
                style={{ marginRight: getWidthDp(10) }}
                name='eye-outline'
                size={15}
                color="#fff"
              />
            }
            title="取消屏蔽"
          /> : null
        }
      </View>
    </View>

  )
}