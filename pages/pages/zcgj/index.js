import {
  Tab,
  TabView,
  Text,
  Badge,
  ListItem,
  Button,
  Icon,
  Header
} from 'react-native-elements';
import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import Details from '../components/Details'
import Warnnings from '../components/Warnnings'
import colors from '../../config/colors';
import { getFontDp, getHeightDp } from '../../../size';
import commonSty from '../../config/commonSty'
import HeaderTool from '../../components/HeaderTool'
import SwipeListViewCom from '../components/SwipeListView';

const ZcGj = ({ navigation, info }) => {

  const [index, setIndex] = useState(0)

  const selectColor = {
    color: colors.primary
  }

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: commonSty.headerStyle,
      headerTitle: () => <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%'
      }}>
        {[{ name: '资产信息', key: 0 }, { name: '告警信息', key: 1 }].map(item =>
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

const styles = StyleSheet.create({
  selects: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white'
  },
  selected: {
    color: 'red',
    borderBottomColor: 'red',
    borderBottomWidth: 1,
    padding: getHeightDp(15)
  },
  noselected: {
    color: 'black',
    padding: getHeightDp(15)
  },
  container: {
    // flex: 1
  }
})

