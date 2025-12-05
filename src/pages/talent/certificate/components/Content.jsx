import React, { useEffect } from 'react';
import CardCertificate from './Card';
import PaginationCertificate from './Pagination';
import { Result } from 'antd';

const ContentCertificate = (props) => {
    const {
      issuedData,
      revokedData,
      onShowPage,
      endOfPage,
      actionNext,
      actionPrev,
      certificateTypes,
      handleClickFilter,
      filterActive,
      isLoading
    } = props;

    useEffect(() => {

    },[filterActive])

    return (
        <div>
            <div className='flex justify-end mx-10 py-3'>
                <button 
                className= {`border-solid border-2 border-blue-950 rounded-3xl w-[100px] h-[30px] text-xs font-medium mx-1 ${filterActive === "all" ? 'bg-blue-950 text-white' : 'bg-white text-blue-950' }`}
                onClick={event => event.preventDefault(handleClickFilter("all"))}
                >
                    All
                </button>
                {
                    certificateTypes?.map((item) => (
                        <button 
                        className={`border-solid border-2 border-blue-950 rounded-3xl w-[100px] h-[30px] text-xs font-medium mx-1 text-blue-950  ${filterActive === item.key ? 'bg-blue-950 text-white' : 'bg-white text-blue-950' }`} 
                        onClick={event => event.preventDefault(handleClickFilter(item.key))}
                        >
                            {item?.label}
                        </button>
                    ))
                }
            </div>
            {
                (!isLoading && issuedData.length === 0 && revokedData.length === 0
                    ?
                    <Result
                    status='404'
                    title='404'
                    subTitle='Sorry Data Not Found' 
                    />
                    :
                    <div>
                    <div className='flex flex-wrap justify-center py-1'>  
                    {/* <div className='grid grid-cols-3 gap-4 justify-items-center py-1'> */}
                        {
                            issuedData && (
                                issuedData.map((items) => (
                                    <CardCertificate>
                                            <CardCertificate.Header data={items}/>
                                            <CardCertificate.Body
                                            title={items?.title}
                                            expiredDate={items?.expiredDate}
                                            />
                                        </CardCertificate>
                                    ))
                            )
                        }
                        {
                            revokedData && (
                                revokedData.map((items) => (
                                    <CardCertificate>
                                            <CardCertificate.Header data={items}/>
                                            <CardCertificate.Body
                                            title={items?.title}
                                            revokedDate={items?.revokeDate}
                                            />
                                        </CardCertificate>
                                    ))
                            )
                        }
                    </div>
                    <div>
                        <PaginationCertificate
                        onShowPage={onShowPage}
                        endOfPage={endOfPage}
                        actionNext={actionNext}
                        actionPrev={actionPrev}
                        />
                        </div>
                    </div>
                )}
            </div>
    )
}

export default ContentCertificate;