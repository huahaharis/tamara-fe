import React from 'react';
import { Button, Table, Image } from 'antd';
import PercentageEventMaster from './PercentageEventMaster';
import Coin from '../../../../../assets/icons/coin.png'
import userCircleSingle from "../../../../../assets/icons/userCircleSingle.png"
import { DeleteOutlined } from '@ant-design/icons';
import SkeletonTable from './SkeletonTable';
import { EVENT_STATUS } from '../../../../../utils/constant';


const expandedRowRender = (data, selectToFinish, selectToDetail) => {
    
    const columns = [
        {
            title: '',
            dataIndex: 'task',
            key: 'task',
            render: (_, record) => {
                let endDateArr = record.endDate && record.endDate.length  ? record.endDate.split("/") : []
                let endDate = endDateArr.length ? endDateArr[2]+"-"+endDateArr[1]+"-"+endDateArr[0] : null
                return (<div className='flex justify-between w-[100%]'>
                    <div className='pl-[35px]'>{record.name}</div>
                    <div>{record.startDate} - {record.endDate}</div>
                    <div>{record.startTime ? record.startTime : "-"}</div>
                    <div className='flex justify-between'>
                        <img className='w-[20px] h-[20px]' src={userCircleSingle} />
                        <p className='ml-[10px]'>{record.participants.length}</p>
                    </div>
                    <div>{record.status == EVENT_STATUS.onGoing ? 'On-Going' : 'Finish' }</div>
                    <div>
                        {
                            record.status == EVENT_STATUS.onGoing ? 
                            <Button danger style={{ backgroundColor: '#DD0000', color: 'white' }} onClick={() => selectToFinish(data)}>
                                Finish 
                            </Button> :
                            <Button danger onClick={() => selectToDetail(data)}>
                                Detail 
                            </Button> 
                            
                        }
                    </div>
                </div>
            )}
        },
    ];
    return <Table columns={columns} dataSource={data} pagination={false} />;
};


const TableDataEvent = ({dataTable, isLoading, selectDelete, selectEdit, selectToFinish, selectToDetail}) => {
    const columns = [
        {
            title: 'Event',
            dataIndex: 'name',
            width: '45%',
            key: 'name',
            render: (_, record) => {
                return (
                    <div className='flex justify-between pr-[20px]'>
                        <div className='pt-[5px] font-bold'>{record.name}</div>
                        <PercentageEventMaster percentage={record.grade} />
                    </div>
                )
            },
        },
        {
            title: 'Type',
            dataIndex: 'type',
            key: 'type',
            render: (_, record) => (
                <div className='flex justify-between pr-[20px]'>
                    <div className='pt-[5px] font-bold text-[#DD0000]'>{record.eventType.name}</div>
                    <div className='font-semibold flex justify-between'>
                        <div className='flex'>
                            <div className='rounded-full bg-[#D0CBFF] w-[30px] h-[30px] text-center text-[#4F40F4] pt-1 mr-2'>XP</div>
                            <p className='pt-1'>{record.xp}</p>
                        </div>
                        <div className='flex ml-[25px]'>
                            <div>
                                <Image width={30} src={Coin} />
                            </div>
                            <p className='pt-1 ml-2'>{record.gc}</p>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: 'Action',
            key: 'action',
            align: 'center',
            width: 170,
            render: (_, record) => {
            console.log('test record', record)
            let showAction = false
            if(record?.events?.length) {
                const indexEventOngoing = record?.events.findIndex(event => event.status === EVENT_STATUS.onGoing)
                if(indexEventOngoing > -1) {
                    showAction = true
                }
            }
            if(!showAction) {
                return <></>
            }
            return    (
                <div>
                    <Button danger className='mr-1' onClick={() => selectEdit(record)}>
                        Edit
                    </Button>
                    <Button type="text" onClick={() => selectDelete(record)}><DeleteOutlined /></Button>
                </div>
            )},
        },
    ];
    if(dataTable) {
        dataTable.forEach(_data => {
            _data.key = _data.id
            if(_data.masterEventTasks && _data.masterEventTasks.length) {
                _data.masterEventTasks.forEach(_task => _task.key = _task.id)
            }
        })
    }

    if(isLoading) {
        return (<SkeletonTable />)
    }

    return (<Table expandable={{
        loading: isLoading,
        defaultExpandAllRows: true,
        expandIcon: ({ expanded }) => expanded ? ( <></> ) : (<></>),
        expandedRowRender: (record) => expandedRowRender(record.events, selectToFinish, selectToDetail)
    }} columns={columns} dataSource={dataTable} pagination={false} />)
};
export default TableDataEvent;