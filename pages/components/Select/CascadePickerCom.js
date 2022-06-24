import React from 'react';
import {
  View,
} from 'react-native';
import Modal from 'react-native-modal';
import { CascadePicker } from "react-native-slidepicker";
import { colors } from '@config';
import { getHeightDp } from '@size';

const CascadePickerCom = ({
  modalVisible,
  cascadesData,
  handleCancel,
  handleConfirm,
  menuLevel
}) => {
  return (
    <Modal
      style={{ flex: 1, margin: 0, justifyContent: 'flex-end' }}
      testID={'modal'}
      isVisible={modalVisible}
      coverScreen={false}
    >

      <View style={{ backgroundColor: 'white' }}>
        {cascadesData && cascadesData.length > 0 ?
          <CascadePicker
            borderTopRadius={20}
            dataSource={cascadesData}
            cancel={handleCancel}
            confirm={handleConfirm}
            pickerDeep={menuLevel}
            pickerStyle={{
              visibleNum: 3,
              activeBgColor: colors.grey5,
              activeBgOpacity: 0.5,
              activeFontSize: 19,
              activeFontColor: colors.primary2,
              normalBgColor: 'white',
              normalBgOpacity: 1,
              normalFontSize: 13,
              normalFontColor: 'black',
            }}
            headOptions={{
              cancelText: '取消',
              confirmText: '确认',
              confirmStyle: { color: colors.primary },
              cancelStyle: { color: colors.primary },
            }}
          /> : null}
        <View style={{ height: getHeightDp(60) }}></View>
      </View>
    </Modal>
  )
}

export default CascadePickerCom