import {
  Text
} from 'react-native-elements';
import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
} from 'react-native';
import Details from '../components/Details'
import colors from '../../config/colors';
import { getFontDp, getHeightDp } from '../../../size';
import SwipeListViewCom from '../components/SwipeListView';

const ZcGj = (props) => {
  const { navigation, info } = props
  const [index, setIndex] = useState(0)

  const selectColor = {
    color: colors.primary
  }

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: () => <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignSelf: 'center',
        width: '70%'
      }}>
        {[
          { name: '资产信息', key: 0 },
          { name: '告警信息', key: 1 }
        ].map(item =>
          <TouchableOpacity onPress={() => setIndex(item.key)}>
            <View>
              <Text style={[index === item.key ? selectColor : {},
              { fontSize: getFontDp(30) }]}>{item.name}</Text>
            </View>
          </TouchableOpacity>
        )}
      </View >
    });
  }, [navigation, index]);

  return (
    <>
      {index === 0 ? <Details info={info} /> : <SwipeListViewCom guid={info.guid} />}
    </>
  )
}

export default ZcGj

