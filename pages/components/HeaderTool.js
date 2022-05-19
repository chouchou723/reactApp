
import React from 'react';
import {
  View,
  Dimensions
} from 'react-native';
const { width, height } = Dimensions.get("window"); //第一种写法
import { hdp, wdp } from '../../size';
import RNCascader from '../components/RNCascader';
import RNSearchBar from '../components/SearchBar'
import Left from '../components/CommonHeader/left'
import Right from '../components/CommonHeader/right'
export default ({
  title,
  isShowSearch,
  onSubmitEditing,
  handleToHeader,
  handleClearInput,
  handleToSearch,
  name1,
  name2,
  name3,
  isOpen1,
  isOpen2,
  isOpen3,
  handleClickMenu1,
  handleClickMenu2,
  handleClickMenu3
}) => {

  return (
    <View style={{ flexDirection: 'column', marginTop: -hdp(15) }}>
      <View style={{ height: hdp(50) }}>
        {isShowSearch ?
          <RNSearchBar
            onSubmitEditing={onSubmitEditing}
            handleToHeader={handleToHeader}
            handleClearInput={handleClearInput}
          />
          : <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: width * 0.95,
              alignItems: 'center',
              alignSelf: 'center'
            }}>
            <Left title={title} />
            <Right handleToSearch={handleToSearch} />
          </View>
        }
      </View>
      <View
        style={{
          width: width * 0.95,
          height: hdp(20),
          flexDirection: 'row',
          justifyContent: 'space-between',
          position: 'absolute',
          top: hdp(40),
          backgroundColor: 'white'
        }}
      >
        <RNCascader
          name={name1}
          isOpen={isOpen1}
          handleClickMenu={handleClickMenu1}
        />

        <RNCascader
          name={name2}
          isOpen={isOpen2}
          handleClickMenu={handleClickMenu2}
        />

        <RNCascader
          name={name3}
          isOpen={isOpen3}
          handleClickMenu={handleClickMenu3}
        />
      </View>
    </View >

  )
}