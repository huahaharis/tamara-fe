import React, {useEffect} from 'react';
import { useSelector } from 'react-redux';
import { RightSquareTwoTone, LeftSquareTwoTone } from '@ant-design/icons';


const PaginationCertificate = ({onShowPage, endOfPage, actionNext, actionPrev}) => {

    const { 
        previousPage,
        nextPage,
    } = useSelector (state => state.certificateTalent);

    useEffect(() => {

    }, [previousPage, nextPage])

    return (
        <div className='flex justify-center py-3'>
            <button
            className='px-4'
            onClick={event => event.preventDefault(actionPrev("decrement"))}
            disabled={!previousPage}
            >
                <LeftSquareTwoTone
                twoToneColor={(previousPage ? "#fc0303" : "#9ca3af" )}
                style={{ fontSize:25 }}
                />
            </button>
            {onShowPage + 1} of {endOfPage}
            <button
            className='px-4'
            onClick={event => event.preventDefault(actionNext("increment"))}
            disabled={!nextPage}
            >
                <RightSquareTwoTone
                twoToneColor={(nextPage ? "#fc0303" : "#9ca3af" )}
                style={{ fontSize:25 }}
                />
            </button>
        </div>
    )
}

export default PaginationCertificate;