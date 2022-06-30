import React from 'react';
import Details from '../components/Details'
import SwipeListViewCom from '../components/SwipeListView';
import { useCapsuleButton } from '@usehooks';
import ManageDetails from '../components/ManageDetails'
import ConfigDetails from '../components/ConfigDetails'
const ZcGj = ({ info }) => {

  const index = useCapsuleButton([
    '资产信息',
    '配置信息',
    '管理信息',
  ])

  return (
    <>
      {index === 0 ?
        <Details info={info} />
        :index === 2 ?
        <ManageDetails info={info} />:
        <ConfigDetails info={info} />
      }
    </>
  )
}

export default ZcGj

