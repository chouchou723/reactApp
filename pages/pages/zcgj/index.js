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
import { getHeightDp } from '../../../size';


const ZcGj = ({ info }) => {
  const [index, setIndex] = useState(0)
  return (
    <>
      <Tab
        value={index}
        onChange={setIndex}
        variant="primary"
        indicatorStyle={{
          backgroundColor: colors.secondary3,
          opacity: 0.8
        }}
      >
        <Tab.Item title="资产信息" />
        <Tab.Item title="告警信息" />
      </Tab>
      <TabView value={index} onChange={setIndex} >
        <TabView.Item
          style={{
            backgroundColor: 'red',
            width: '100%'
          }}>
          <Details info={info} />
        </TabView.Item>
        <TabView.Item
          style={{
            backgroundColor: 'blue',
            width: '100%'
          }}>
          <Warnnings guid={info.guid} />
        </TabView.Item>
      </TabView>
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

