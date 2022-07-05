import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';
import {
  Button,
  Text
} from '@rneui/themed';
import Modal from "react-native-modal";
import { colors } from '@config'
import { getWidthDp, getHeightDp, getFontDp } from '@size';
import { DynamicStyleSheet, useDynamicValue } from 'react-native-dynamic';

export default  (title1,message1,confirmBtnName1,fnConfirm1)=> {
//   constructor(props) {
//     super(props);
    // const state = {
    //   isVisible: false,
    //   title: '系统提示',
    //   message: '系统提示',
    //   confirmBtnName: '确定',
    //   fnConfirm: null,
    //   styles:useDynamicValue(dyss),
    // };
//   }
const  styles=useDynamicValue(dyss);
const [isVisible,setIsVisible] = useState('false');
const [title,setTitle] = useState('系统提示');
const [message,setMessage] = useState('系统提示');
const [confirmBtnName,setConfirmBtnName] = useState('确定');
  const showModal = (title1 = '系统提示', message = '系统提示', confirmBtnName = '确定', fnConfirm) => {
    console.log(title, 'message')
    setIsVisible(true);
    setTitle(title1);
    setMessage(message1);
    setConfirmBtnName(confirmBtnName1);
    // this.setState({
    //   ...this.state, title, message, confirmBtnName, fnConfirm, isVisible: true
    // })
  };
 const closeModal = () => {
    setIsVisible(false);
    // this.setState({
    //   ...this.state, isVisible: false
    // })

  };

    return (
      <Modal
        testID={'modal'}
        isVisible={ isVisible}
        animationIn="zoomInDown"
        animationOut="zoomOutUp"
        animationInTiming={1000}
        animationOutTiming={100}
        backdropTransitionInTiming={1000}
        backdropTransitionOutTiming={10}
      >

        <View style={styles.modalSty}>
          <View
            style={[styles.boxTitle]}
          >
            <Text style={{ fontSize: getFontDp(35) }}>{ title}</Text>
          </View>

          <View style={styles.messageView}>
            <View style={styles.proxyTitle}>
              <Text style={styles.messageText}>{ message}</Text>
            </View>
          </View>
          <View
            style={styles.buttonView}>
            <Button
              type="clear"
              title="取消"
              titleStyle={styles.clearTitleStyle}
              containerStyle={styles.clearContainerStyle}
              onPress={closeModal}
            />

            <Button
              title={ confirmBtnName}
              type="clear"
              titleStyle={styles.confirmBtnTitleStyle}
              containerStyle={styles.confirmBtnContainerStyle}
              onPress={ fnConfirm1}
            />
          </View>
        </View>
      </Modal >
    )
}

const dyss =new DynamicStyleSheet({

  modalSty: {
    // margin: 5,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignContent: 'center',
    borderRadius: 5
  },
  boxTitle: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: getHeightDp(20),
    marginBottom: getHeightDp(40)
  },
  proxyTitle: {
    height: getHeightDp(40),
    marginLeft: getWidthDp(20),
    marginRight: getWidthDp(20)
  },
  messageView: {
    height: getHeightDp(80),
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: getHeightDp(10),
  },
  messageText: {
    color: colors.grey2, fontSize: getFontDp(32)
  },
  buttonView: {
    height: getHeightDp(80),
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.white,
    borderRadius: 5
  },
  clearTitleStyle: {
    color: colors.grey2,
  },
  clearContainerStyle: {
    flex: 1,
    justifyContent: 'center'
  },
  confirmBtnTitleStyle: {
    color: colors.blue,
    fontWeight: 'bold',
  },
  confirmBtnContainerStyle: {
    flex: 1, justifyContent: 'center'
  }

})