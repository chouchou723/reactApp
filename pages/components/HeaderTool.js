
import React from 'react';
import {
  View,
} from 'react-native';
import Left from '../components/CommonHeader/left'
import Right from '../components/CommonHeader/right'
import { getHeightDp } from '../../size'
export default ({
  title,
  pathName,
  from,
  HeaderTitleProps
}) => {

  return (
    <View style={{
      // flexDirection: 'column',
      // height: '100%',
    }}>
      <View
        style={{
          width: '100%',
          marginTop: getHeightDp(15),
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
            alignItems: 'center',
          }}>
          <Left title={title} />
          <Right pathName={pathName} from={from} />
        </View>

      </View>
      <View
        style={{
          width: '95%',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: getHeightDp(18),
          marginBottom: getHeightDp(10),
          alignSelf: 'center',
        }}
      >
        {HeaderTitleProps}

      </View>
    </View >
  )
}