import React from 'react';
import { Modal, Space } from 'antd';
import { CheckCircleTwoTone, CloseCircleTwoTone } from '@ant-design/icons';

const Alert = ({openAlert, handleCancel, type='error', message}) => {
    let colorButton = "bg-red-500"
    if (type === "success") colorButton = "bg-lime-500"
    return (
        <Modal
        open={openAlert}
        centered
        onCancel={handleCancel}
        footer={null}
        width={300}
        closeIcon={false}
        >
            <div className='grid justify-items-center'>
                <div className='p-5'>
                    <Space>
                        {type === "success" &&
                            <CheckCircleTwoTone
                            twoToneColor="#52c41a" 
                            style={{ fontSize:150 }}
                        />
                        }
                        {type === "error" &&
                            <CloseCircleTwoTone
                            twoToneColor="#fc0303" 
                            style={{ fontSize:150 }}
                        />
                        }
                    </Space>
                </div>
                <div className='p-3'>
                    <p className='font-semibold'>{message}</p>
                </div>
                <div className='p-3'>
                    <button
                    className={`rounded-lg ${colorButton} w-[150px] h-[30px] text-white`}
                    onClick={handleCancel}
                    >
                        {type === "success" && 'Continue'}
                        {type === "error" && 'Try Again'}
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default Alert;