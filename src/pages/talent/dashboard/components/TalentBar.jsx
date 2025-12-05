import React, { useEffect, useState } from 'react'
import { Card, Button, Progress } from 'antd'
import './style.css'
import DashboardTalentRepo from '../../../../repositores/talentRepo/DashboardTalentRepo'
import { useNavigate } from 'react-router-dom'
import RouteTalent from '../../../../services/RouteTalent'

const TalentBar = () => {
  const navigate = useNavigate()
  const [coin, setCoin] = useState(0)
  const [userRank, setUserRank] = useState({
    rank:0, total:0, position: 0
  })
  const [userBadge, setUserBadge] = useState({
    badgeName:'', badgesXp:0, badgeLevel:0, badgesXpTotal:0
  })

  const [frontHelp, setFrontHelp] = useState ({})
  const [backHelp, setBackHelp] = useState ({})

  function iconClick(){

  }

  const name = localStorage.getItem('name')

  const getDataTalent = async () => {
    try {
      const { data } = await DashboardTalentRepo.getDashboardTalent()
      const {gcTotal, rangked, totalUser, badgesXp, badges} = data.data
      const userPosition = (totalUser - rangked)
      setCoin(gcTotal)
      setUserRank(user => ({ ...user, total: totalUser, rank: rangked, position: userPosition}))
      setUserBadge(uBadge => ({ ...uBadge, badgeName: badges.name, badgesXp: badgesXp, badgeLevel: badges.level, badgesXpTotal: badges.xp})) 
    } catch (error) {
      console.log(error)
    } 
  }

  useEffect(() => {
    getDataTalent()
  }, [])

  return (
    <div className='w-[100%] pl-[50px] pr-[50px] pt-[0.5rem]' style={{backgroundImage: "url(assets/images/Background.png)", backgroundColor: "#E53737", borderRadius: "0px 0px 50px 50px"}}>
      <div className='text-[#FFFFFF] text-3xl font-bold mb-1'>Welcome, {name}</div>
      <div className='text-[#FFFFFF] text-l'>Take a look at your journey.</div>
      <div className='card-container w-[100%] md:flex sm:flex-none lg:flex justify-between'>
        <Card
          style={{
            marginTop: 15,
            marginBottom: 25,
            width: '27rem'
          }}
        >
          <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
            <div className='badge-xp-container'>
              <div className='badge' style={{display:'flex'}}>
                <img
                  src={
                    // `/assets/icons/${userBadge.badgeImage}`
                    `/assets/icons/badge.png`
                  }
                  alt={`badge`}
                  style={{width:'2rem', height:'2rem'}}
                />
                <div className='ml-5'>
                  <p className='text-xs'>Current Badge</p>
                  <p className='font-bold text-xl'>{userBadge.badgeName}</p>
                </div>
              </div>
              <div className='xp mt-5' style={{display:'flex'}}>
                <img
                  src={`/assets/icons/xpLogo.png`}
                  alt={`xp`}
                  style={{width:'2rem', height:'2rem'}}
                />
                <div className='xp ml-5'>
                  <p>Total XP</p>
                  <p className='font-bold text-l'>{userBadge.badgesXp}</p>
                </div>
              </div>
            </div>

            <div className='foto'>
              <img
                  src={`/assets/icons/picture.png`}
                  alt={`xp`}
                  style={{width:'7rem', height:'7rem'}}
              />
            </div>
          </div>

          <div className='level mt-5'>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'end'}}>
              <p className='font-bold text-xl'>Level {userBadge.badgeLevel}</p>
              <p className='text-[#969696] font-semibold text-xs'>{userBadge.badgesXp}/{userBadge.badgesXpTotal} XP</p>
            </div>
            <Progress percent={userBadge.badgesXp} showInfo={false}/>
          </div>
        </Card>

        <Card className='theCard' style={{marginTop: 15, marginBottom: 25, width: '22rem'}}>

          <div className='cardFront'>
            <div style={{display:'flex', justifyContent: 'space-between', alignItems:'center'}}>
              <p className='font-bold text-xl'>My Coins</p>
              <img
                    src={`/assets/icons/help.png`}
                    alt={`help`}
                    style={{width:'1rem', height: '1rem'
                    }}
                  />
            </div>
            <div className='mt-3' style={{display: 'flex', alignItems: 'center'}}>
              <img
                  src={`/assets/icons/coin.png`}
                  alt={`coin`}
                  style={{width:'2rem'}}
                />
              <p className='text-[#FEA832] font-bold text-3xl ml-5'>{coin}</p>
            </div>
            <p className='text-[#969696] font-semibold text-xs mt-1'>Exchange your coins for rewards</p>

            <Button style={{ background: '#DD0000', color: "white", width:'100%', marginTop: '20%'}} onClick={() => navigate(RouteTalent.reward)}>Redeem Coins</Button>
          </div>
        </Card>

        <Card
          style={{
            marginTop: 15,
            marginBottom: 25,
            width: '22rem',
          }}
        >
          <p className='font-bold text-xl'>My Rank</p>
          <div className='mt-3' style={{display: 'flex', alignItems: 'center'}}>
            <img
                src={`/assets/icons/rank.png`}
                alt={`rank`}
                style={{width:'2rem'}}
              />
            <div style={{display: 'flex', alignItems: 'end'}}>
              <p className='text-[#000000] font-bold text-3xl ml-5'> {userRank.rank}</p>
              <p className='text-[#6C6FA9] font-bold text-l'> / {userRank.total}</p>
            </div>
          </div>
            <p className='text-[#969696] font-semibold text-xs mt-1'>Wow, you're ahead of {userRank.position} others!</p>

          <Button style={{ background: '#DD0000', color: "white", width:'100%', marginTop: '20%'}} onClick={() => navigate(RouteTalent.leaderboard)}>Let’s, Find Out Who Leads!</Button>
        </Card>
      </div>
    </div>
  )
}

export default TalentBar