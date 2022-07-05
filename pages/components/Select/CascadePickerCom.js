import React from 'react';
import {
  View,
  TouchableWithoutFeedback,
  Dimensions,
  StyleSheet
} from 'react-native';
import Modal from 'react-native-modal';
import { CascadePicker } from "react-native-slidepicker";
import { colors } from '@config';
import { getFontDp, getHeightDp, getWidthDp } from '@size';
const { width, height } = Dimensions.get('window');
import { useDarkMode } from 'react-native-dynamic';

const CascadePickerCom = ({
  modalVisible,
  cascadesData,
  handleCancel,
  handleConfirm,
  menuLevel
}) => {
  const isDarkMode = useDarkMode()
  return (
    <Modal
      style={styles.modalSty}
      testID={'modal'}

      backdropTransitionInTiming={500}
      backdropTransitionOutTiming={0}
      isVisible={modalVisible}
      coverScreen={false}
    >
      <TouchableWithoutFeedback onPressIn={() => handleCancel()}>
        <View style={styles.touchableWithoutFeedbackView} />
      </TouchableWithoutFeedback>

      <View style={[styles.cascadePickerView,{ backgroundColor:isDarkMode?colors.dkGreyBg: colors.pwhite,}]}>
        {cascadesData && cascadesData.length > 0 ?
          <CascadePicker
            borderTopRadius={20}
            dataSource={cascadesData}
            cancel={handleCancel}
            confirm={handleConfirm}
            pickerDeep={menuLevel}
            pickerStyle={{
                visibleNum: 5,
                activeBgOpacity: 0.5,
                activeFontSize: getFontDp(40),
                normalBgOpacity: 1,
                normalFontSize: getFontDp(24),
                activeBgColor:isDarkMode?colors.dkGreyBg: colors.grey5,
                activeFontColor:isDarkMode?colors.feishu1: colors.primary2,
                normalBgColor: isDarkMode?colors.dkGreyBg:colors.pwhite,
                normalFontColor:isDarkMode?colors.pwhite: colors.grey2,
            }}
            headOptions={{
              cancelText: '取消',
              confirmText: '确认',
              backgroundColor: isDarkMode?colors.dkGreyBg:colors.pwhite,
              confirmStyle: styles.confirmStyle,
              cancelStyle: styles.cancelStyle,
            }}
          /> : null}
      </View>
    </Modal>
  )
}

export default CascadePickerCom

const styles = StyleSheet.create({
  modalSty: {
    flex: 1,
    margin: 0,
    justifyContent: 'flex-end'
  },
  touchableWithoutFeedbackView: {
    position: 'absolute',
    width,
    height,
    top: 0,
    left: 0
  },
  cascadePickerView: {
   
    height: getHeightDp(500),
    paddingLeft: getWidthDp(20),
    paddingRight: getWidthDp(20)
  },
  pickerStyle: {
  
  },
  confirmStyle: {
    color: colors.primary
  },
  cancelStyle: {
    color: colors.grey2
  }
})