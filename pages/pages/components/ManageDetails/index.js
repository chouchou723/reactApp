import React from 'react';
import { TabNavigator, DetailRenderItem } from '@components/RenderItems';
import moment from 'moment';
const ManageDetails = ({ info = {} }) => {

  const {
    assetId,
    department,
    manageTag,
    deviceUse,
    deviceOwner,
  } = info
  const data1 = [
    { name: '资产编号', value: assetId },
    { name: '所属部门', value: department },
    { name: '资产管理标签', value: manageTag },
    { name: '资产用途', value: deviceUse },
    { name: '资产所有人', value: deviceOwner },
  ]

  return (
    <DetailRenderItem data={data1} />
  )
}

export default ManageDetails
