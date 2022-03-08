import React, { useEffect, useState } from 'react';
import { Text } from 'react-native-elements';
import { Button, TextInput, View, Image, StyleSheet, Alert, Modal, ScrollView } from 'react-native';
import { postFetch } from '../../../../../utils'

const warnType = {
  Critical: "严重",
  Warning: "警告",
  Minor: "轻微",
}
export default (props) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [value, onChangeText] = React.useState('');
  const { route, navigation } = props
  const item = route.params.item
  const state = route.params.state //untreated待处理 processe已处理 masked已屏蔽
  const { severity, message, handlingSuggestion, createTime, id } = item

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
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{ flex: 1, color: 'black' }}>
      <View style={styles.container}>
        <View>
          <View style={styles.row}>
            <Text style={styles.textFont}>流水号</Text>
            <Text>{id}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont}>告警等级</Text>
            <Text>{warnType[severity]}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont}>告警信息</Text>
            <Text>{message}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont}>来自数据中心</Text>
            <Text>123</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont}>处理建议</Text>
            <Text>{handlingSuggestion}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont} >发生时间</Text>
            <Text>{createTime}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.textFont}>持续时间</Text>
            <Text>{1}</Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-around', margin: 50 }}>
            {state === 'untreated' ? <>
              <Button
                onPress={() => {
                  setModalVisible(true);
                }}
                title="处理"
              />
              <Button
                onPress={onPressLearnMore}
                title="屏蔽"
              />
            </> : null}
            {state === 'masked' ? <>
              <Button
                onPress={jiepingbi}
                title="取消屏蔽"
              />
            </> : null}
          </View>
        </View>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={{ flex: 1 }}>
          <View style={{
            backgroundColor: 'white',
            flex: 1
          }}>
            <View style={{ flex: 5 }}>
              <Text style={{ margin: 10 }}>处理建议</Text>
              <TextInput
                style={{ height: 40, margin: 10, borderColor: 'gray', borderWidth: 1 }}
                onChangeText={text => onChangeText(text)}
                value={value}
              />
            </View>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              marginBottom: 10
            }}>
              <Button
                onPress={() => {
                  setModalVisible(false);
                }}
                title="取消"
              />
              <Button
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
            </View>

          </View>
        </View>
      </Modal>
    </ScrollView >
  )
}

const styles = StyleSheet.create({
  container: {
    // flex: 1
  },
  title: {
    color: 'blue',
    margin: 5
  },
  row: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 5,
    backgroundColor: 'white'
  },
  textFont: {
    color: 'black'
  }
})