import React, { useEffect } from 'react';
import { Table } from 'antd';

const CertificateIssuedTable = ({tabs, data, openRevoke, actionDetails, actionPreview}) => {

    const getIdCertificate = (actionTask, selectedId) => {
        if (actionTask === 'open') openRevoke(selectedId);
        else if (actionTask === 'details') actionDetails(selectedId); 
        else if (actionTask === 'preview') actionPreview(selectedId);
    }

    useEffect(() => {
        
    },[data])

    const columns = [
        {
            title: "ID",
            dataIndex: "key",
            key: "key",
        },
        {
            title: "Title",
            dataIndex: "title",
            key: "title",
        },
        {
            title: "Type",
            dataIndex: "type",
            key: "type",
        },
        {
            title: "Issued To",
            dataIndex: "issuedTo",
            key: "issuedTo",
        },
        {
            title: ( 
                tabs === "issued" 
                ? "Date"
                : "Revoked"
            ),
            dataIndex: (
                tabs === "issued" 
                ? "date"
                : "revoked"
            ),
            key: (
                tabs === "issued" 
                ? "date"
                : "revoked"
            )
        },
        {
            title: "Action",
            dataIndex: "action",
            key: "action",
            render: (_, data) => (
                <div className='flex flex-row'>
                    {
                        tabs === "issued" && (
                            <div className='flex flex-row'>
                                <button 
                                className='px-5 text-blue-900 pointer-cursor font-medium'
                                onClick={(event) => event.preventDefault(getIdCertificate('preview', data.key))}
                                >
                                    Preview
                                </button>
                                <button 
                                className='bg-red-600 flex border-2 text-white w-[80px] justify-center rounded-[7px] cursor-ponter'
                                onClick={(event) => event.preventDefault(getIdCertificate('open', data.key))}
                                >
                                    Revoke
                                </button>
                            </div>
                        )
                    }
                    {
                        tabs === "revoke" && (
                            <div>
                                <button 
                                className='bg-white flex border-2 border-red-600 text-red-600 w-[80px] justify-center rounded-[7px] cursor-ponter'
                                onClick={(event) => event.preventDefault(getIdCertificate('details', data.key))}
                                >
                                    Detail
                                </button>
                            </div>
                        )
                    }
                </div>
            )
        }
    ];

    return (
            <Table columns={columns} dataSource={data} pagination={false}  />
    )

}

export default CertificateIssuedTable;