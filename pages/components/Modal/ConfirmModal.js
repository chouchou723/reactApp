import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';
import {
  Button,
  Text
} from 'react-native-elements';
import Modal from "react-native-modal";
import { colors } from '@config'
import { getWidthDp, getHeightDp, getFontDp } from '@size';
//   import { StatusBar } from 'react-native';
// import { color } from 'react-native-reanimated';

// const statusBarHeight = StatusBar.currentHeight;
export default class ConfirmModal extends React.Component {
    constructor(props) {
      super(props);
      this.minShowingTime = 200;
      this.state = {
        isVisible:false, 
        title : '系统提示', 
        message : '系统提示', 
        confirmBtnName : '确定',
         fnConfirm:null, 
        isLoading: false,
        loadingText:'请稍后...',
      };
    }
  
    showModal = (title = '系统提示', message = '系统提示', confirmBtnName = '确定', fnConfirm) => {
        console.log(title,'message')
        this.setState({
        ...this.state,title,message,confirmBtnName,fnConfirm,isVisible:true
        })
    };
    closeModal = () => {
        this.setState({
            ...this.state,isVisible:false
        })
  
    };
  
    render() {
      return (
        <Modal
        testID={'modal'}
        isVisible={this.state.isVisible}
        // backdropOpacity={0.8}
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
            <Text style={{ fontSize: getFontDp(35) }}>{this.state.title}</Text>
          </View>
  
          <View style={{
            //   width: '100%',
            height: getHeightDp(80),
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginTop: getHeightDp(10),
            //    alignItems: 'center',
  
          }}>
            <View style={styles.proxyTitle}>
              <Text style={{ color: colors.grey2, fontSize: getFontDp(32) }}>{this.state.message}</Text>
            </View>
  
  
  
  
          </View>
          <View
            style={{
              height: getHeightDp(80),
              flexDirection: 'row',
              justifyContent: 'space-around',
              backgroundColor: colors.white,
              borderRadius: 5
            }}>
            <Button
              type="clear"
              title="取消"
              titleStyle={{
                color: colors.grey2,
              }}
              containerStyle={{ flex: 1, justifyContent: 'center' }}
              onPress={() =>this.closeModal()}
            />

            <Button
              title={this.state.confirmBtnName}
              type="clear"
              titleStyle={{
                color: colors.blue,
                fontWeight: 'bold',
  
              }}
              containerStyle={{ flex: 1, justifyContent: 'center' }}
              onPress={this.state.fnConfirm}
            />
          </View>
          {/* </View> */}
  
  
        </View>
      </Modal >
      )
    }
  }

const styles = StyleSheet.create({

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

})