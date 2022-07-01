import React from 'react';
import {
  View,TouchableWithoutFeedback,Dimensions
} from 'react-native';
import Modal from 'react-native-modal';
import { CascadePicker } from "react-native-slidepicker";
import { colors } from '@config';
import { getFontDp, getHeightDp, getWidthDp } from '@size';
const {width, height} = Dimensions.get('window');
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
    
      backdropTransitionInTiming={500}
      backdropTransitionOutTiming={0}
      isVisible={modalVisible}
      coverScreen={false}
    >
      <TouchableWithoutFeedback onPressIn={()=>handleCancel()}>
        <View  style={{position:'absolute',width,height,top:0,left:0}}/>
    </TouchableWithoutFeedback>

      <View style={{ backgroundColor: 'white',height:getHeightDp(500),paddingLeft:getWidthDp(20),paddingRight:getWidthDp(20) }}>
        {cascadesData && cascadesData.length > 0 ?
          <CascadePicker
        
            borderTopRadius={20}
            dataSource={cascadesData}
            cancel={handleCancel}
            confirm={handleConfirm}
            pickerDeep={menuLevel}
            pickerStyle={{
              visibleNum: 5,
              activeBgColor: colors.grey5,
              activeBgOpacity: 0.5,
              activeFontSize: getFontDp(40),
              activeFontColor: colors.primary2,
              normalBgColor: 'white',
              normalBgOpacity: 1,
              normalFontSize: getFontDp(24),
              normalFontColor: colors.grey2,
            }}
            headOptions={{
              cancelText: '取消',
              confirmText: '确认',
              confirmStyle: { color: colors.primary },
              cancelStyle: { color: colors.grey2 },
            }}
          /> : null}
        {/* <View style={{ height: getHeightDp(60) }}></View> */}
      </View>
    </Modal>
  )
}

export default CascadePickerCom