import React, { useState, useEffect } from 'react';
import TableRedeemHistory from './components/Table';
import TitleMasterAdmin from '../componets_global/TitleMaster';
import ActionBarMaster from '../componets_global/ActionBarMaster';
import CallApi from '../../../services/Request-Helper';
import {
    DownloadOutlined
} from '@ant-design/icons'
import { Space } from 'antd';
import { Link, NavLink } from 'react-router-dom';

const dataRedeem = [
    {
        key: 1,
        name: "Vincent",
        email: "vincent@idstar.co.id",
        rewards: "Shopping Voucher",
        quantity: "2",
        date: "23 Agustus 2023 15:03"
    },
    {
        key: 2,
        name: "Vincent",
        email: "vincent@idstar.co.id",
        rewards: "Shopping Voucher",
        quantity: "2",
        date: "23 Agustus 2023 15:03"
    },
    {
        key: 3,
        name: "Vincent",
        email: "vincent@idstar.co.id",
        rewards: "Shopping Voucher",
        quantity: "2",
        date: "23 Agustus 2023 15:03"
    },
    {
        key: 4,
        name: "Vincent",
        email: "vincent@idstar.co.id",
        rewards: "Shopping Voucher",
        quantity: "2",
        date: "23 Agustus 2023 15:03"
    },
    {
        key: 5,
        name: "Vincent",
        email: "vincent@idstar.co.id",
        rewards: "Shopping Voucher",
        quantity: "2",
        date: "23 Agustus 2023 15:03"
    },
]

const host = process.env.REACT_APP_BASE;

const RedeemHistory = () => {
    const [histories, setHistories] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);
    const [isAlert, setAlert] = useState(false);
    const [message, setMessage] = useState("");
    
    useEffect(() => {
        actionGetAll();
    },[]);

    // const actionGetAll = () => {
    //     setIsLoading(true);
    //     async function fetchData() {
    //         const response = await(CallApi({
    //             url: `${host}api/v1/redeem-coins/list?page=0&size=10&voucherId=&userId=`,
    //             method: 'GET'
    //         }));
    //         if (response?.data.status === 200) {
    //             setIsSuccess(true);  
    //             setIsError(false);
    //             response?.data?.data?.content.map((item, index) => {
    //                 setHistories([...histories, {
    //                     key: index,
    //                     name: item?.user?.fullname,
    //                     email: item?.user?.username,
    //                     rewards: item?.voucher?.description,
    //                     quantity: item?.qty,
    //                     date: item?.created_date,
    //                 }]);
    //                 console.log(histories)
    //             });
    //         } else {`
    //             setIsSuccess(false);
    //             setIsError(true);
    //             setAlert(true);
    //             setMessage("Failed to get data redeem History");
    //         }
    //     }
    //     fetchData();
    //     setIsLoading(false)
    // }

    const actionGetAll = () => {
        setIsLoading(false);
        async function fetchData() {
            const response = await CallApi({
                url: `${host}api/v1/redeem-coins/list?page=0&size=10&voucherId=&userId=`,
                method: 'GET'
            })
            if (response?.data.status === 200) {
                setIsSuccess(true);  
                setIsError(false);
                let tempData = []
                await response?.data?.data?.content?.forEach((item, index) => {
                tempData.push({
                    key: index,
                    name: item?.user?.fullname,
                    email: item?.user?.username,
                    rewards: item?.voucher?.description,
                    quantity: item?.qty,
                    date: item?.created_date,
                    });
                });
                setHistories(tempData);
            }
        }
        fetchData()
    };

    const actionDownload = () => {
        setIsLoading(true);
        window.location.assign(`${host}api/v1/redeem-coins/generate-file`, "_blank");
        actionGetAll();
        setIsLoading(false);
    };
 
    return (
        <div className='container'>
            <div className='w-[100%] p-[40px]'>
                <TitleMasterAdmin>Redeem History</TitleMasterAdmin>
                <ActionBarMaster
                 buttonTitle={<Space><DownloadOutlined className="flex py-1" /> Download</Space>}
                 actionButton={actionDownload}
                //  handleInput={setKeyword}
                 />
                 {!isLoading && (
                     <TableRedeemHistory data={histories}/>
                     )
                 }
            </div>
        </div>
    )
};

export default RedeemHistory;