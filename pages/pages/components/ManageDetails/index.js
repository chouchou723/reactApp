import React from 'react';
import { TabNavigator, DetailRenderItem } from '@components/RenderItems';
import { useFetchHooks } from '@usehooks';

const ManageDetails = ({ info = {} }) => {

  const {
    assetId,
    department,
    manageTag,
    deviceUse,
    deviceOwner,
    extensionLabelObj,
    deviceUseDepartmentFullName,
    belongedToDepartmentFullName,
    deviceUseDate,
    deviceUser
  } = info

  const queryExtensionField = useFetchHooks(`/assetManagement/queryExtensionField`, [])

  const data1 = [
    { name: '设备编号', value: assetId },
    { name: '所属部门', value: belongedToDepartmentFullName },
    { name: '设备管理标签', value: manageTag },
    { name: '设备用途', value: deviceUse },
    { name: '设备所有人', value: deviceOwner },
  ]

  const data2 = [
    { name: '设备使用部门', value: deviceUseDepartmentFullName },
    { name: '设备使用人', value: deviceUser },
    { name: '领用日期', value: deviceUseDate },
  ]

  const data3 = queryExtensionField.map(item => ({
    name: item.label,
    value: extensionLabelObj[item.id]
  }))


  return (
    <TabNavigator key="zidee"

      titleItem={[
        { name: "设备管理信息", data: data1, key: 'zjx1' },
        { name: "设备使用信息", data: data2, key: 'zjx2' },
        { name: "设备扩展信息", data: data3, key: 'zjx3' },
      ]}
      renderItem={data => <DetailRenderItem data={data} />}
    />
  )

}

export default ManageDetails
