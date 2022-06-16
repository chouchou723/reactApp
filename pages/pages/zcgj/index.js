import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
} from 'react-native';
import {
  Text
} from 'react-native-elements';
import Details from '../components/Details'
import colors from '../../config/colors';
import { getFontDp, getHeightDp, getWidthDp } from '../../../size';
import SwipeListViewCom from '../components/SwipeListView';

const borderRadiusValue = 20

const ZcGj = (props) => {
  const { navigation, info } = props
  const [index, setIndex] = useState(0)

  const left = {
    borderTopLeftRadius: borderRadiusValue,
    borderBottomLeftRadius: borderRadiusValue,
    backgroundColor: index === 0 ? colors.primary2 : colors.white
  }
  const right = {
    borderTopRightRadius: borderRadiusValue,
    borderBottomRightRadius: borderRadiusValue,
    backgroundColor: index === 1 ? colors.primary2 : colors.white
  }

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: () =>
        <View
          style={{
            width: '80%',
            backgroundColor: 'white',
          }}>
          <View style={{
            flexDirection: 'row',
            borderRadius: borderRadiusValue,
            alignSelf: 'center',
            borderColor: colors.grey5,
            borderWidth: 1,
          }}>
            {
              [
                { name: '资产信息', key: 0 },
                { name: '告警信息', key: 1 }
              ].map(item =>
                <TouchableOpacity onPress={() => setIndex(item.key)}>
                  <View style={[{
                    width: getWidthDp(160),
                    height: getHeightDp(60),
                    justifyContent: 'center',
                    alignItems: 'center'
                  }, item.key === 0 ? left : right,
                  ]}>
                    <Text style={[{ color: index === item.key ? colors.white : colors.primary2 },
                    { fontSize: getFontDp(25) }]}>{item.name}</Text>
                  </View>
                </TouchableOpacity>
              )
            }
          </View >
        </View>
    });
  }, [navigation, index]);

  return (
    <>
      {index === 0 ?
        <Details info={info} />
        :
        <SwipeListViewCom guid={info.guid} />
      }
    </>
  )
}

export default ZcGj

