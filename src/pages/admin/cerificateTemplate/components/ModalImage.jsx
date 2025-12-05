import React from 'react';
import { 
    Card,
    Modal,
    Input,
 } from 'antd';
const  { Meta } = Card;

const certificateList = [
    { value: 'Design A', label: 'Design A', image: "https://img.freepik.com/free-vector/gradient-modern-certificate-template_23-2148986335.jpg?w=1060&t=st=1693239729~exp=1693240329~hmac=d8af185314de4d863bbaa9d880e17e64371d33c900e31e2567c7602d20f0809b"},
    { value: 'Design B', label: 'Design B', image: "https://img.freepik.com/premium-vector/excellence-award-diploma-template_23-2148599137.jpg"},
    { value: 'Design C', label: 'Design C', image: "https://img.freepik.com/premium-vector/blue-theme-certificate-template_369920-146.jpg"},
]

const ModalSelectImage = (props) => {
    const {
        open,
        handleCancel
    } = props;
    return (
        <>
            <Modal
            open={open}
            footer={null}
            width={375}
            onCancel={handleCancel}
            >
                <div className='px-4 py-5'>
                <Input 
                className="w-[300px]"
                placeholder="Search Here"
                suffix={<img src="/assets/icons/search-icon.svg" alt="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
                />
                </div>
                <div className='overflow-y-auto h-[500px]'>
                    <div className='flex justify-center p-3'>
                        <Card
                        hoverable
                        style={{ width:250 }}
                        cover={
                            <img 
                            alt="example" 
                            src="https://img.freepik.com/free-vector/engraving-hand-drawn-ornamental-certificate-template_23-2148976151.jpg?w=1060&t=st=1693538101~exp=1693538701~hmac=0256ed2ffcd7d0bda6677050c27dfffd3c34b86bb91ac42459507e366080292e" 
                            />}
                            >
                            <Meta title="Certificate Template"/>
                        </Card>
                    </div>
                    <div className='flex justify-center p-3'>
                        <Card
                        hoverable
                        style={{ width:250 }}
                        cover={
                            <img 
                            alt="example" 
                            src="https://img.freepik.com/free-vector/engraving-hand-drawn-ornamental-certificate-template_23-2148976151.jpg?w=1060&t=st=1693538101~exp=1693538701~hmac=0256ed2ffcd7d0bda6677050c27dfffd3c34b86bb91ac42459507e366080292e" 
                            />}
                            >
                            <Meta title="Certificate Template"/>
                        </Card>
                    </div>
                    <div className='flex justify-center p-3'>
                        <Card
                        hoverable
                        style={{ width:250 }}
                        cover={
                            <img 
                            alt="example" 
                            src="https://img.freepik.com/free-vector/engraving-hand-drawn-ornamental-certificate-template_23-2148976151.jpg?w=1060&t=st=1693538101~exp=1693538701~hmac=0256ed2ffcd7d0bda6677050c27dfffd3c34b86bb91ac42459507e366080292e" 
                            />}
                            >
                            <Meta title="Certificate Template"/>
                        </Card>
                    </div>
                </div>
            </Modal>
        </>
    )
}

export default ModalSelectImage;