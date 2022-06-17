import React from 'react';
import Details from '../components/Details'
import SwipeListViewCom from '../components/SwipeListView';
import { useCapsuleButton } from '@usehooks';

const ZcGj = ({ info }) => {

  const index = useCapsuleButton([
    '资产信息',
    '告警信息',
  ])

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

