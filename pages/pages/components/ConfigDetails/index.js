import React from 'react';
import { TabNavigator, DetailRenderItem } from '@components/RenderItems';
import { useFetchHooks } from '@usehooks';
import { Empty } from '@/components';
import ConfigRenderItem from '@/components/RenderItems/ConfigRenderItem'
import { WaterMarkViewCom } from '@components'

const ConfigDetails = ({ info = {} }) => {
  const info_res = useFetchHooks(`/inventory/queryAllPartsListByGuid?deviceGuid=${info.guid}`)
  const serverData = info_res.cpu ? info_res : {};


  const server = [
    // { name: '基本信息',key:'server1', data: {manager:serverData?.manager,system:serverData?.system} },
    { name: `CPU (${serverData.cpu?.length || 0})`, type: 'config', key: 'server2', data: serverData?.cpu },
    { name: `内存 (${serverData.memory?.length || 0})`, type: 'config', key: 'server3', data: serverData?.memory },
    { name: `硬盘 (${serverData.drive?.length || 0})`, type: 'config', key: 'server4', data: serverData?.drive },
    { name: `网络 (${serverData.networkadapters?.length || 0})`, type: 'config', key: 'server5', data: serverData?.networkadapters },
    { name: `电源 (${serverData.power?.length || 0})`, type: 'config', key: 'server6', data: serverData?.power },
    { name: `风扇 (${serverData.fans?.length || 0})`, type: 'config', key: 'server7', data: serverData?.fans },
    { name: `PCIe (${serverData.PCIeDevices?.length || 0})`, type: 'config', key: 'server8', data: serverData?.PCIeDevices },
    { name: `RAID卡 (${serverData.storages?.length || 0})`, type: 'config', key: 'server9', data: serverData?.storages },
    { name: `其他 (${serverData.boards?.length || 0})`, type: 'config', key: 'server10', data: serverData?.boards },
  ]
  const netDeviceData = info_res.inventory ? info_res.inventory : [];
  const netDevice = [
    { name: `网络端口 (${netDeviceData.length || 0})`, type: 'config', key: 'netDevice1', data: netDeviceData },
  ]
  const storageData = info_res.filesystem ? info_res : {};
  const storage = [
    // { name: '基本信息',type:'config',key:'storage1', data: {system:storageData?.system} },
    { name: `机框 (${storageData.enclosure_info?.length || 0})`, type: 'config', key: 'storage2', data: storageData?.enclosure_info },
    { name: `控制器 (${storageData.controller?.length || 0})`, type: 'config', key: 'storage3', data: storageData?.controller },
    { name: `硬盘 (${storageData.disk?.length || 0})`, type: 'config', key: 'storage4', data: storageData?.disk },
    { name: `电源 (${storageData.power?.length || 0})`, type: 'config', key: 'storage5', data: storageData?.power },
    { name: `风扇 (${storageData.fans?.length || 0})`, type: 'config', key: 'storage6', data: storageData?.fans },
    { name: `BBU (${storageData.backup_power?.length || 0})`, type: 'config', key: 'storage7', data: storageData?.backup_power },
  ]

  const tabItem = info.deviceType.indexOf('2') === 0 ? netDevice : (info.protocolType === 'ipmi' || info.redfishVersion || info.deviceType.indexOf('1') === 0) ? server :
    (info.deviceType.indexOf('3') === 0 && info.deviceType !== '3-14-16') ? storage : [];

  if (((info.protocolType === 'ipmi' || info.redfishVersion || info.deviceType.indexOf('1') === 0) && Object.keys(serverData).length === 0) ||
    ((info.deviceType.indexOf('2') === 0 && netDeviceData.length === 0)) || ((info.deviceType.indexOf('3') === 0 && info.deviceType !== '3-14-16') && Object.keys(storageData).length === 0)) {
    return null
  }

  return (tabItem.length > 0 ?

    (<TabNavigator
      key="zideecd"
      titleItem={tabItem}
      renderItem={
        (data, key) => {
          return <WaterMarkViewCom>
            <ConfigRenderItem key={key} data={data} tabtype={key} />
          </WaterMarkViewCom>
        }}
    />)
    :
    (<Empty isBottom={false} />)

  )
}

export default ConfigDetails
