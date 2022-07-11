// import { reduce } from 'lodash';
import React, { useEffect, useState } from 'react';
import {
  View, Text,
  StyleSheet,
} from 'react-native';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/FontAwesome';
import { getWidthDp, getHeightDp, getFontDp } from '@size';
import { colors } from '@config'

export default class AlertModal extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
          type:'error',
        visable: false,
        message:'网络错误',
        time:3000,
        colorsarr:{
            error:[colors.danger,colors.red],
            success:[colors.green100,colors.ok]
        }
      };
    }
  
    showLoading = (type='error',message='网络错误',time=3000,) => {
        console.log(message,'13123message')
        this.setState({
            ...this.state,type,message,time,visable:true
        })
    };
    dismissLoading = () => {
        setTimeout(() => {
            this.setState({
                ...this.state,visable:false
            })
        }, this.state.time);
  
    };
  
    render() {
      return (
        <Modal
      animationIn="fadeIn"
      animationOut="fadeOut"
      animationInTiming={500}
      animationOutTiming={500}
      onModalShow={this.dismissLoading()}
      backdropOpacity={0}
      testID={'alertModal'}
      isVisible={this.state.visable}
      style={styles.modalView}
    >
      <View style={[styles.lineView,{
          backgroundColor:this.state.colorsarr[this.state.type][0], marginTop: getHeightDp(20)+(global.deviceBottom||0)
      }]}>
        <Icon name={this.state.type==='error'?"remove":'check'}
          size={getFontDp(40)}
          color={this.state.colorsarr[this.state.type][1]} />
        <Text style={{ color: this.state.colorsarr[this.state.type][1] }} ellipsizeMode={'tail'} numberOfLines={1}>{this.state.message}</Text>
      </View>

    </Modal>
      )
    }
  }
  
const styles = StyleSheet.create({
  modalView: {
    padding: 0, margin: 0, justifyContent: 'flex-start', alignItems: 'center'
  },
  lineView: {
   borderRadius: getWidthDp(10),
     maxWidth: getWidthDp(700),
    height: getHeightDp(60), flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center',
    paddingLeft: getWidthDp(30),
    paddingRight: getWidthDp(30),
  }
})