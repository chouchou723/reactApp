import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,Dimensions
} from 'react-native';
import {
  Button,
  Text
} from '@rneui/themed';
import Modal from "react-native-modal";
import { colors } from '@config'
import { getWidthDp, getHeightDp, getFontDp } from '@size';
const { height } = Dimensions.get('screen');
export default class ConfirmModal extends React.Component {
  constructor(props) {
    super(props);
    this.minShowingTime = 200;
    this.state = {
      isVisible: false,
      title: '系统提示',
      message: '系统提示',
      confirmBtnName: '确定',
      fnConfirm: null,
      theme: false,
      cb:null,
      para:[],
    };
  }

  showModal = (title = '系统提示', message = '系统提示', confirmBtnName = '确定', fnConfirm, theme = false,cb=null,para=[]) => {
    console.log(title, 'message')
    this.setState({
      ...this.state, title, message, confirmBtnName, fnConfirm, theme,cb, para,isVisible: true
    })
  };
  closeModal = () => {
    this.setState({
      ...this.state, isVisible: false
    })
    if(this.state.cb){
        this.state.cb(...this.state.para);
    }

  };

  render() {
    return (
      <Modal
        testID={'modal'}
        statusBarTranslucent
        deviceHeight={height}
        isVisible={this.state.isVisible}
        animationIn="zoomInDown"
        animationOut="zoomOutUp"
        animationInTiming={1000}
        animationOutTiming={100}
        backdropTransitionInTiming={1000}
        backdropTransitionOutTiming={10}
        onRequestClose={() => {
            this.closeModal()
        }}
      >
        <View style={[styles.modalSty, { backgroundColor: this.state.theme ? colors.dkGreyBgno : colors.pwhite }]}>
          <View
            style={[styles.boxTitle]}
          >
            <Text style={{ fontSize: getFontDp(35), color: this.state.theme ? colors.pwhite : colors.pblack }}>{this.state.title}</Text>
          </View>

          <View style={styles.messageView}>
            <View style={styles.proxyTitle}>
              <Text style={[styles.messageText, { color: this.state.theme ? colors.pwhite : colors.pgrey2 }]}>{this.state.message}</Text>
            </View>
          </View>
          <View
            style={[styles.buttonView, { backgroundColor: this.state.theme ? colors.dkGreyBgno : colors.pwhite, }]}>
            <Button
              type="clear"
              title="取消"
              titleStyle={{ color: colors.grey100 }}
              containerStyle={styles.clearContainerStyle}
              onPress={() => this.closeModal()}
            />

            <Button
              title={this.state.confirmBtnName}
              type="clear"
              titleStyle={styles.confirmBtnTitleStyle}
              containerStyle={styles.confirmBtnContainerStyle}
              onPress={()=>this.state.fnConfirm(...this.state.para)}
            />
          </View>
        </View>
      </Modal >
    )
  }
}

const styles = StyleSheet.create({

  modalSty: {
    // margin: 5,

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
    fontSize: getFontDp(32)
  },
  buttonView: {
    height: getHeightDp(80),
    flexDirection: 'row',
    justifyContent: 'space-around',

    borderRadius: 5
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