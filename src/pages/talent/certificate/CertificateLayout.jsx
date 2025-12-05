import React from 'react';
import HeaderCertificateTalent from './components/Header';

const LayoutCertificate = ({children}) => {
    return (
        <React.Fragment>
            <div className='container mx-auto'>
                <HeaderCertificateTalent />
                <main>{children}</main>
            </div>
        </React.Fragment>
    )
}

export default LayoutCertificate;