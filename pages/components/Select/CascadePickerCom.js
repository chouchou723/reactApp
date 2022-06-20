import React, { useEffect, useState } from 'react';
import {
  View,
} from 'react-native';
import Modal from 'react-native-modal';
import { CascadePicker } from "react-native-slidepicker";
import { getHeightDp } from '@size';
import colors from '@config/colors';

const CascadePickerCom = ({
  modalVisible,
  setModalVisible,
  cascadesData,
  handleCancel,
  handleConfirm,
  menuLevel
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        Alert.alert("Modal has been closed.");
        setModalVisible(!modalVisible);
      }}
      style={{ flex: 1, margin: 0, justifyContent: 'flex-end' }}
    >

      <View style={{ backgroundColor: '#F5F5F5', color: 'black' }}>
        {cascadesData && cascadesData.length > 0 ?
          <CascadePicker
            dataSource={cascadesData}
            cancel={handleCancel}
            confirm={handleConfirm}
            pickerDeep={menuLevel}
            pickerStyle={{
              itemHeight: getHeightDp(50),
              visibleNum: 5,
              activeBgColor: '#FAF0E6',
              activeBgOpacity: 0.5,
              activeFontSize: 19,
              activeFontColor: '#f4511e',

              normalBgColor: 'white',
              normalBgOpacity: 1,
              normalFontSize: 13,
              normalFontColor: 'black',
            }}
            headOptions={{
              cancelText: '取消',
              confirmText: '确认',
              headHeight: getHeightDp(80),
              //  borderTopRadius: 10,
              backgroundColor: colors.grey4,
              confirmStyle: { color: '#fff' },
              cancelStyle: { color: '#fff' },
            }}
          /> : null}
      </View>
    </Modal>
  )
}

export default CascadePickerCom