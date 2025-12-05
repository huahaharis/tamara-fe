import '../MasterEvent.css'

const PercentageEventMaster = ({percentage}) => (
    <>
       <div className="wrapper-percentage-event w-[35px] h-[35px] font-semibold" >
            {percentage}%
        </div> 
    </>
);
export default PercentageEventMaster;