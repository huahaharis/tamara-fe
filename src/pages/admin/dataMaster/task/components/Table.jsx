import React from 'react'
import { Table } from 'antd';
import { useNavigate } from 'react-router-dom';
import RouteAdm from '../../../../../services/routeAdm';

const TaskTable = ({
    DataTable,
    onDelete,
    isLoading,
}) => {
    const navigate = useNavigate();
    const columns = [
        {
            title: 'Name',
            dataIndex: 'title',
            key: 'title',
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
        },
        {
            title: 'Created By',
            dataIndex: 'createdBy',
            key: 'createdBy',
            render: (text, index) => <div key={index}>{text?.fullname}</div>,
        },
        {
            title: 'Last Edited By',
            dataIndex: 'modifiedBy',
            key: 'modifiedBy',
            render: (text, index) => <div key={index}>{text?.fullname}</div>,
        },
        {
            title: 'Action',
            dataIndex: 'action',
            key: 'action',
            render: (_, record) => (
                <div className='flex flex-row' key={record}>
                    <div className='bg-white flex border-2 border-red-600 text-red-600 w-[60px] justify-center items-center rounded-[7px] cursor-pointer' onClick={()=>navigate(RouteAdm.addTask, {state: {screen: "EDIT", data: record}})}>Edit</div>
                    <img src="/assets/icons/delete.svg" alt="" className="ml-4 cursor-pointer" onClick={()=>onDelete(record.id)}/>
                </div>
              ),
        },
    ];
    return (
        <div className='mb-10 mt-5'>
            <div>
                <Table
                    loading={isLoading}
                    columns={columns}
                    dataSource={DataTable}
                    pagination={false}
                />
            </div>
        </div>
    )
}

export default TaskTable