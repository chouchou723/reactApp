import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  TouchableOpacity
} from 'react-native';
import { Text } from 'react-native-elements';
import commonSty from '../../config/commonSty';
import RNCascader from '../RNCascader';

const HeaderTitleRadio = ({
  data = [],
  closeModal,
  setState,
  state,
  filterNum,
  isOpen,
  handleClickMenu
}) => {

  return (
    <>
      {data.map(({ name, id }) =>
        <TouchableOpacity key={id} onPress={() => {
          closeModal()
          setState(id)
        }}>
          <View>
            <Text
              style={[
                state === id ? commonSty.selectFilterText : commonSty.noselectFilterText,
              ]}>
              {name}
            </Text>
          </View>
        </TouchableOpacity>
      )}

      <RNCascader
        filterNum={filterNum}
        name='筛选'
        isOpen={isOpen}
        handleClickMenu={handleClickMenu}
      />

    </>
  )
}

export default HeaderTitleRadio