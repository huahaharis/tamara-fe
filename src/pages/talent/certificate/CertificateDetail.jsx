import React from 'react';
import { useSelector } from 'react-redux'; 
import { useNavigate, useLocation } from 'react-router-dom';
import RouteTalent from '../../../services/RouteTalent';
import { ArrowLeftOutlined } from '@ant-design/icons';
import LayoutCertificate from './CertificateLayout';


const CertificateDetails = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const actionBack = () => {
        navigate (RouteTalent.certificate)
    }

    const {activeTab} = useSelector(state => state.certificateTalent);

    return (
        <LayoutCertificate>
        <div className='grid justify-center pt-10'>
            <div className='flex flex-row w-full pb-10'>
                <button className='border rounded-full grid justify-items-center flex items-center h-[30px] w-[30px]' onClick={actionBack}>
                <ArrowLeftOutlined
                twoToneColor="#fc0303"
                style={{ fontSize:16 }}
                />
                </button>
                <p className='px-2'>Back</p>
            </div>
            <div className='flex w-full'>
                <div className="w-[400px] h-[425px] max-w-sm bg-gray-500 border rounded-2xl shadow-md mx-2 my-2 flex w-2/6 items-center">
                    <img
                    className="p-0 h-60 w-[100%] h-[75%] object-cover"
                    alt="certificate"
                    src="https://img.freepik.com/free-vector/gradient-golden-luxury-certificate-template_23-2149031875.jpg?w=996&t=st=1694528764~exp=1694529364~hmac=13c9596852895dc9f6b52438fb9a0e711b2cc6e833f5b1bbe1ca6eff07a8bb61"
                    />
                </div>
                <div className='flex w-4/6 flex-col w-[550px] h-[425px] px-4'>
                    <div>
                        <h1
                        className='text-blue-950 font-bold text-4xl'
                        >
                            {location.state?.title}
                        </h1>
                        <div className='py-2'>
                            <h3
                            className='border border-2 rounded-md border-slate-400 text-slate-400 font-base text-lg text-center w-[150px] h-[35px]'
                            >
                                {location.state?.type}
                            </h3>
                        </div>
                    </div>
                    <div className='text-sm tracking-wide'>
                        <div className='pb-3'>
                            <p className='text-slate-300'>
                                Event
                            </p>
                            <p className='text-blue-900'>
                                {location.state?.eventName}
                            </p>
                        </div>
                        {
                            activeTab === "certificate" && (
                                <div className='pb-3'>
                                    <p className='text-slate-300'>
                                        Event Type  
                                    </p>
                                    <p className='text-blue-900'>
                                        Sharing Session
                                    </p>
                                </div>
                            )
                        }
                        <div className='pb-3'>
                            <p className='text-slate-300'>
                                Date Issued
                            </p>
                            <p className='text-blue-900'>
                                {location.state?.issuedDate}
                            </p>
                        </div>
                        {
                            activeTab === "certificate" && (
                                <div className='pb-3'>
                                    <p className='text-slate-300'>
                                        Valid Date
                                    </p>
                                    <p className='text-blue-900'>
                                        {location.state?.expiredDate}
                                    </p>
                                </div>
                            )
                        }
                        {
                            activeTab === "revoked" && (
                                <div>
                                    <div className='pb-3'>
                                        <p className='text-slate-300'>
                                            Date Revoked
                                        </p>
                                        <p className='text-red-700'>
                                            {location.state?.revokeDate}
                                        </p>
                                    </div>
                                    <div className='pb-3'>
                                        <p className='text-slate-300'>
                                            Reason
                                        </p>
                                        <p className='text-red-700'>
                                            {location.state?.reason}
                                        </p>
                                    </div>
                                </div>
                            )
                        }
                        <div className='pb-3'>
                            <p className='text-slate-300'>
                                Valid Certificate ID
                            </p>
                            <p className='text-blue-900'>
                                {location.state?.key}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </LayoutCertificate>
    )
}

export default CertificateDetails;