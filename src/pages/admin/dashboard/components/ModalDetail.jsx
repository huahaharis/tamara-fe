import { Modal } from "antd";
import React, { useEffect, useState } from "react";
import MasterDashboardRepo from "../../../../repositores/adminRepo/DashboardRepo";
import { capitalizeEachWord } from "../../../../utils/utils";

const Information = ({ talent }) => {
  return (
    <div className="my-8 flex justify-between">
      {/* name */}
      <div className="flex items-center grow">
        <div className="w-[64px] h-[64px] text-center bg-[#d9d9d9] border-[3px] rounded-full border-[#fff] shadow-lg items-center flex justify-center mr-2">
          <div className="text-3xl font-bold text-[#979797]">{ talent.fullName[0].toUpperCase() }</div>
        </div>
        <div>
          <div className="font-semibold text-[#4c4c4c]"> { talent.fullName } </div>
        </div>
      </div>
      {/* xp */}
      <div className="mr-6 flex items-center">
        <div className="w-[30px] h-[30px] rounded-full bg-[#D0CBFF] text-[#4F40F4] font-bold items-center flex justify-center mr-2 text-sm">
          XP
        </div>
        <div className="text-[#4C4C4C] font-medium"> { talent.totalXp } </div>
      </div>
      {/* icon */}
      <div className="mr-8 flex items-center">
        <img src="/assets/images/coin.svg" alt="" className="mr-2" width={30} />
        <div className="text-[#4C4C4C] font-medium"> { talent.totalGc } </div>
      </div>
    </div>
  );
};

const Rank = ({ dataRank }) => {
  return (
    <div className="mb-8">
      <div className="font-bold mb-1">Current Rank</div>
      <div className="">{ dataRank?.rank || 0 }/{ dataRank?.total || 0 }</div>
    </div>
  );
};

const Certificate = ({certificates}) => {
  return (
    <div className="mb-8">
      <div className="font-bold mb-2">Certificates</div>
      { 
        certificates.length > 0 
          ? certificates.map((cert, i) => {
            return(
              <div className="mb-1" key={i}>{ cert.event.name }</div>
            )
          }) 
        : <div>-</div> 
      }
    </div>
  )
}

const Champion = ({champions}) => {
  return (
    <div>
      <div className="font-bold mb-2">Champion</div>
      {
        champions.length > 0 ?
         champions.map(champ => {
          return (
            <div className="flex justify-between mb-1" key={champ.id}>
              <div> { capitalizeEachWord(champ.type) } </div>
              <div>{ capitalizeEachWord(champ.title) }</div>
            </div>
          )
         })
        : <div>-</div>
      }
    </div>
  )
}

const ModalDetail = ({ show, closeModal, currentTalent }) => {

  const [certificates, setCertificates] = useState([])
  const [champions, setChampions] = useState([])
  const [dataRank, setDataRank] = useState(null)

  const getDetailLeaderboard = async () => {
    try {
      const { data } = await MasterDashboardRepo.getDetailLeaderboard(currentTalent.id)
      setDataRank({
        rank: data.rangked,
        total: data.totalUser
      })
      setCertificates(data.listCertificate)
      setChampions(data.listChampion)
    } catch (error) {
      setDataRank(null)
      setCertificates([])
      setChampions([])
    }
  }

  useEffect(() => {
    if (show) {
      getDetailLeaderboard()
    }
  }, [show])
  

  return (
    <Modal open={show} onCancel={closeModal} footer={null} title="User Detail">
      <Information talent={currentTalent} />
      <Rank dataRank={dataRank} />
      <Certificate certificates={certificates} />
      <Champion champions={champions} />
    </Modal>
  );
};

export default ModalDetail;
