import React from 'react';
import HeaderImage from "../../../../assets/images/header.png";

const HeaderCertificateTalent = () => {
    return (
        <div
        className='grid content-center px-10 text-3xl text-white font-medium'
        style={{ backgroundImage: `url(${HeaderImage})`, width: '100%', height: '100px',backgroundPositionY: '-10px', backgroundPositionX:'650px', backgroundSize:'50%'}}
        >
            <h1>Certificates</h1>
        </div>
    )
}

export default HeaderCertificateTalent;