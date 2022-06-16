import { reduce } from 'lodash';
import React, { useEffect, useState } from 'react';
import {
  View,Text,
  StyleSheet,
} from 'react-native';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/FontAwesome';
import {getWidthDp,getHeightDp,getFontDp } from '../../../size';
import colors from '../../config/colors'

const setInvisable = (time,fn)=>{
    setTimeout(() => {
        fn(false);
    }, time);
}
const AlertModal = ({message='网络错误',visable,time,fn}) => {
  return (
    <Modal
      animationIn="fadeIn"
        animationOut="fadeOut"
        animationInTiming={500}
        animationOutTiming={500}
        onModalShow={setInvisable(time,fn)}
        backdropOpacity={0}
      testID={'alertModal'}
        isVisible={visable}
      style={styles.modalView}
    >
        <View style={styles.lineView}>
        <Icon   name="remove"
            size={20}
            color={colors.red} />
        <Text style={{color:colors.red}} ellipsizeMode={'tail'} numberOfLines={1}>{message}</Text>
        </View>
       
    </Modal>
  )
}

export default AlertModal
const styles = StyleSheet.create({
    modalView:{
        padding:0, margin: 0, justifyContent: 'flex-start',alignItems:'center'
    },
    lineView:{marginTop:getHeightDp(20),borderRadius:getWidthDp(10),
        backgroundColor:colors.danger,maxWidth:getWidthDp(700),
        height:getHeightDp(60),flexDirection:'row',
        alignItems:'center',justifyContent:'center',
        paddingLeft:getWidthDp(30),
        paddingRight:getWidthDp(30),
}
})