import React, { useEffect } from 'react';
import { Table } from 'antd';

const TableRedeemHistory = ({data}) => {

    useEffect(() => {

    },[data]);

    const columns = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Rewards",
            dataIndex: "rewards",
            key: "rewards",
        },
        {
            title: "Quantity",
            dataIndex: "quantity",
            key: "quantity",
        },
        {
            title: "Date",
            dataIndex: "date",
            key: "date",
        },
    ];

    return  (
        <Table columns={columns} pagination={false} dataSource={data}></Table>
    )

};

export default TableRedeemHistory;