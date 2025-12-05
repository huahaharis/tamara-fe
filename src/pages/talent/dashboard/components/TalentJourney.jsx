import React, { useEffect, useState } from "react";
import { Card, Row, Col, Button } from "antd";
import DashboardTalentRepo from '../../../../repositores/talentRepo/DashboardTalentRepo'
import { useNavigate } from "react-router-dom";
import RouteTalent from "../../../../services/RouteTalent";

const TalentJourney = () => {
    const navigate = useNavigate()
    const [userJourney, setUserJourney] = useState({
        enabler:0, developer:0
    })
    const [onGoing, setOnGoing] = useState([])
    const [issuedCertificate, setIssuedCertificate] = useState([])
    const [revokedCertificate, setRevokedCertificate] = useState([])
  
    const getDataTalent = async () => {
      try {
        const { data } = await DashboardTalentRepo.getDashboardTalent()
        const {toalDeveloper, toalEnabler} = data.data
        setUserJourney(uJourney => ({ ...uJourney, enabler:toalEnabler, developer:toalDeveloper }))
      } catch (error) {
        console.log(error)
      } 
    }
    
    const getJourneyTalent = async () => {
      try {
        const { data } = await DashboardTalentRepo.getTalentJourney()
        const { content } = data.data
        setOnGoing(data.data.content)
      } catch (error) {
        console.log(error)
      } 
    }

    const getIssuedCertificateTalent = async () => {
      try {
        const { data } = await DashboardTalentRepo.getIssuedCertificate()
        const { content } = data.data
        setIssuedCertificate(data.data.content)
      } catch (error) {
        console.log(error)
      } 
    }
    
    const getRevokedCertificate = async () => {
      try {
        const { data } = await DashboardTalentRepo.getRevokedCertificate()
        const { content } = data.data
        setRevokedCertificate(data.data.content)
      } catch (error) {
        console.log(error)
      } 
    }

    const getEnablerOrDeveloper = (journeyType) => {
      if (!journeyType) return "enabler";
      if (journeyType.toLowerCase().includes("developer")) return "developer";
      return "enabler";
    }

    useEffect(() => {
        getDataTalent()
        getJourneyTalent()
        getIssuedCertificateTalent()
        getRevokedCertificate()
      }, [])

  return (
    <>
      <div className="width-[300px]">
        <Row gutter={[16, 16]}>
            <Col span={9}>
                <p className="text-xl font-bold mb-8">My Journey</p>
                <Card>
                    <div style={{display:'flex', justifyContent:'center'}}>
                        <img
                            src={`/assets/images/journey.png`}
                            alt={`journey`}
                            style={{width:'10rem', height:'10rem'}}
                        />
                    </div>
                    <p  className="text-lg font-semibold mb-2 mt-5">Total Finished Events</p>
                    <Row gutter={[8,0]} style={{padding:'5px'}}>
                        <Col span={12}>
                            <Card>
                                <p className="text-[#070A52] text-4xl font-bold">{userJourney.enabler}</p>
                                <p className="text-[#A8A8A8] text-xs mt-2 mb-1">Automation Enabler</p>
                            </Card>
                        </Col>
                        <Col span={12}>
                            <Card>
                                <p className="text-[#070A52] text-4xl font-bold">{userJourney.developer}</p>
                                <p className="text-[#A8A8A8] text-xs mt-2 mb-1">Automation Developer</p>
                            </Card>
                        </Col>
                    </Row>
                    <div className="m-[2rem]"></div>
                    <p className="text-lg font-semibold mb-5">Ongoing Events</p>

                    {/* ongoingEvent */}
                    <ul>
                        {onGoing.slice(0, 3).map(ongoing => (
                            <li key={ongoing.id} style={{marginBottom:'1.2rem'}}>
                                <Card>
                                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems:'center'}}>
                                        <div className="p-2 text-xs" style={{border: '1px solid #E0E0E0', borderRadius:'0.5rem', display:'flex', justifyContent:'center', alignItems:'center'}}>{ongoing.masterEvent.eventType.name}</div>
                                        <p className="text-xs">{ongoing.masterEvent.journey.name}</p>
                                    </div>
                                    <p className="text-[#000000] text-lg font-bold mt-3">{ongoing.name}</p>
                                    <p className="text-[#A8A8A8] text-xs">3 out of 5 task completed.</p>
                                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems:'end'}}>
                                        <p className="text-[#000000] text-xs font-semibold mt-3">Rewards</p>
                                        <div style={{display:'flex', alignItems:'center'}}>
                                            <img
                                                src={`/assets/icons/coin.png`}
                                                alt={`coin`}
                                                style={{width:'1rem', height:'1rem'}}
                                            />
                                            <p className="text-[#FE9923] ml-2">{ongoing.masterEvent.gc} Coin</p>
                                            <p className="text-[#4F40F4] ml-3 mr-1">XP</p>
                                            <p className="text-[#4F40F4]">{ongoing.masterEvent.xp}</p>
                                        </div>
                                    </div>
                                    <Button style={{ background: '#DD0000', color: "white", width:'100%', marginTop: '1.2rem'}}
                                    onClick={() => navigate(`/talent/${getEnablerOrDeveloper(ongoing.masterEvent.journey.name)}/journey/events/${ongoing.id}`)}>Continue</Button>
                                </Card>
                            </li>
                        ))}
                    </ul>
                </Card>
            </Col>
            <Col span={15}>
            <p className="text-xl font-bold mb-8">My Certificates</p>
                <Card>
                    <div style={{display:'flex', justifyContent:'space-between'}}>
                        <p className="text-lg font-semibold mb-5">Issued Certificate</p>
                        <button onClick={() => navigate(RouteTalent.certificate)}>
                            <p className="text-[#070A52] text-sm font-semibold">View All</p>
                        </button>
                    </div>
                    <Row>
                        <Col span={24}>
                            <ul>
                                {issuedCertificate.slice(0, 3).map(issued =>
                                    <li key={issued.id} style={{marginBottom:'1.2rem'}}>
                                        <Card>
                                            <div style={{display: 'flex', justifyContent: 'space-between'}}>
                                                <div className="p-2 text-xs" style={{border: '1px solid #E0E0E0', borderRadius:'0.5rem', display:'flex', justifyContent:'center', alignItems:'center'}}>{issued.certificate.typeCertificate.type}</div>
                                                <p className="text-[#A8A8A8] text-xs font-semibold mt-2 mb-1">{issued.certificate.certificate_id}</p>
                                            </div>
                                            <p className="text-[#070A52] text-lg font-bold mt-3">{issued.certificate.title}</p>
                                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems:'center'}}>
                                                <p className="text-[#A8A8A8] text-xs mt-2 mb-1">From '{issued.event.name}'</p>
                                                <p className="text-xs mt-2 mb-1">Expires at {issued.certificate.expiredDate}</p>
                                            </div>
                                        </Card>
                                    </li>
                                )}
                            </ul>
                        </Col>
                    </Row>

                    <div style={{display:'flex', justifyContent:'space-between', marginTop:'2rem'}}>
                        <p className="text-lg font-semibold mb-5">Revoked Certificate</p>
                        <button onClick={() => navigate(RouteTalent.certificate)} component={"My Reward"}>
                            <p className="text-[#070A52] text-sm font-semibold">View All</p>
                        </button>
                    </div>
                    <Row>
                        <Col span={24}>
                            <ul>
                                {revokedCertificate.slice(0, 3).map(revoked =>
                                    <li key={revoked.id} style={{marginBottom:'1.2rem'}}>
                                        <Card>
                                            <div style={{display: 'flex', justifyContent: 'space-between'}}>
                                                <div className="p-2 text-xs" style={{border: '1px solid #E0E0E0', borderRadius:'0.5rem', display:'flex', justifyContent:'center', alignItems:'center'}}>{revoked.certificate.typeCertificate.type}</div>
                                                <p className="text-[#A8A8A8] text-xs font-semibold mt-2 mb-1">{revoked.certificate.certificate_id}</p>
                                            </div>
                                            <p className="text-[#070A52] text-lg font-bold mt-3">{revoked.certificate.title}</p>
                                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems:'center'}}>
                                                <p className="text-[#A8A8A8] text-xs mt-2 mb-1">From '{revoked.event.name}'</p>
                                                <p className="text-xs mt-2 mb-1">Revoked at {revoked.certificate.expiredDate}</p>
                                            </div>
                                        </Card>
                                    </li>
                                )}
                            </ul>
                        </Col>
                    </Row>
                </Card>
            </Col>
        </Row>
      </div>
    </>
  );
};

export default TalentJourney;
