import React, { useEffect, useState } from 'react';
import { Button, TextInput, View, Image, StyleSheet, Text, Alert, Modal, ScrollView } from 'react-native';
import { getFetch } from '../../../../../utils'

const warnType = {
  Critical: "严重",
  Warning: "告警",
  Minor: "轻微",
}

export default (props) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [value, onChangeText] = React.useState('Useless Placeholder');
  const { route } = props
  console.log('props', props)
  const item = route.params.item
  ///assetManagement/queryAssetsByCondition?guid=1ec5affe-b8af-4627-9bdb-421d2de7aa5b
  console.log('item', item)
  const { severity, message, handlingSuggestion, createTime } = -item
  const onPressLearnMore = () => {
  }
  return (
    <ScrollView style={{ flex: 1 }}>
      <View style={styles.container}>
        <View>
          <View style={styles.row}>
            <Text>告警等级</Text>
            <Text>{warnType[severity]}</Text>
          </View>
          <View style={styles.row}>
            <Text>告警信息</Text>
            <Text>{message}</Text>
          </View>
          <View style={styles.row}>
            <Text>来自数据中心</Text>
            <Text>123</Text>
          </View>
          <View style={styles.row}>
            <Text>处理建议</Text>
            <Text>{handlingSuggestion}</Text>
          </View>
          <View style={styles.row}>
            <Text>发生时间</Text>
            <Text>{createTime}</Text>
          </View>
          <View style={styles.row}>
            <Text>持续时间</Text>
            <Text>{1}</Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
            <Button
              onPress={() => {
                setModalVisible(true);
              }}
              title="处理"
              color="#841584"
              accessibilityLabel="Learn more about this purple button"
            />
            <Button
              onPress={onPressLearnMore}
              title="屏蔽"
              color="#841584"
              accessibilityLabel="Learn more about this purple button"
            />
          </View>
        </View>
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
        <View>
          <View style={{
            backgroundColor: 'blue',
          }}>
            <View style={{ marginTop: 50 }}>
              <Text>处理建议</Text>
            </View>
            <View>
              <TextInput
                style={{ height: 40, borderColor: 'gray', borderWidth: 1 }}
                onChangeText={text => onChangeText(text)}
                value={value}
                numberOfLines={4}
              />
            </View>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
            }}>
              <Button
                onPress={() => {
                  setModalVisible(false);
                }}
                title="确定"
                color="#841584"
                accessibilityLabel="Learn more about this purple button"
              />
              <Button
                onPress={() => {
                  setModalVisible(false);
                }}
                title="取消"
                color="#841584"
                accessibilityLabel="Learn more about this purple button"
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
    margin: 5
  }
})