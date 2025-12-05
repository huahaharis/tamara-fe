import React from 'react';
import { 
    Modal,
    Typography, 
    Form, 
    Input,
 } from 'antd';

 
 const ModalEditBadges = (props) => {
    const {
        open, 
        handleCancel,
        formBadges,
        valueEdit,
        modalTitle,
        instruction,
        buttonAction
    } = props;

    const {Text} = Typography;

    return (
        <div className="bg">
            <Modal
            open={open}
            footer={null}
            onCancel={handleCancel}
            >
                <div className='mb-8'>
                    <h1 className="text-2xl font-bold">{modalTitle}</h1>
                    <Text className="text-xs" type="secondary">{instruction}</Text>
                </div>
                <div>
                    <Form
                    name="basic"
                    form={formBadges}
                    labelCol={{ span: 6}}
                    wrapperCol={{ span: 17 }}
                    style={{ maxWidth: 600 }}
                    initialValues={{ remember:true }}
                    onFinish={valueEdit}
                    autoComplete="off"
                    >
                        <Form.Item
                        label="Level"
                        name="level"
                        style={{ align: "left" }}
                        >
                            <Input disabled />
                        </Form.Item>

                        <Form.Item
                        label= "Name"
                        name="name"
                        >
                            <Input placeholder="Enter name"/>
                        </Form.Item>

                        <Form.Item
                        label="XP Point"
                        name="xp_point"
                        >
                            <Input type='number' placeholder='Input XP Point'/>
                        </Form.Item>
                        
                        <Form.Item className="flex justify-end px-6">
                            <button className="bg-red-600 w-[150px] h-[30px] text-white rounded" >
                                {buttonAction}
                            </button>
                        </Form.Item>

                    </Form>
                </div>
            </Modal>
        </div>
    );
};

export default ModalEditBadges;