import { React, useEffect } from 'react'
import './Sidebar.css'
import { useState } from "react";
import { NavLink } from "react-router-dom";
import RouteAdm from "../../../services/routeAdm";
import AlertUtility from '../../Alert/Alert';
import { useNavigate } from "react-router-dom";
import RouteName from '../../../helper/routeName';
import DashboardTalentRepo from '../../../repositores/talentRepo/DashboardTalentRepo';

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const [show, setShow] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const onClickLogout = () => {
    AlertUtility.confirmAlert({
      text: 'You want to logout?',
      confirmText: 'Yes, logout!',
      onConfirm: logoutUser
    })
  }

  
  const logoutUser = () => {
    localStorage.clear()
    navigate(RouteName.login)
  }

  const getDataTalent = async () => {
    const response = await DashboardTalentRepo.getTalentProfile()
    setName(response.data.data.fullname)
    setEmail(response.data.data.username)
  }

  useEffect(() => {
    getDataTalent()
  })

  const Menus = [
    { title: "Dashboard", src: "dashboard", route: RouteAdm.dashboard, hasChild: false },
    { title: "Leaderboard", src: "leaderboard", route: RouteAdm.leaderboard, hasChild: false },
    { title: "User Management", src: "usermanagement", route: RouteAdm.userManagement, hasChild: false },
    { title: "Certificates", src: "certif", route: RouteAdm.certificateIssued, hasChild: false },
    { title: "Redeem History", src: "redeem", route: RouteAdm.redeemHistory, hasChild: false },
    {
      title: "Data Master",
      src: "datamaster",
      route: "",
      hasChild: true,
      Childs: [
        {
          title: "Master Event",
          src: "masterevent",
          route: RouteAdm.masterEvent
        },
        {
          title: "Event",
          src: "event",
          route: RouteAdm.event
        },
        {
          title: "Task",
          src: "task",
          route: RouteAdm.task
        },
        {
          title: "Certificate Template",
          src: "certificatetemplate",
          route: RouteAdm.certificateTemplate
        },
        {
          title: "Badges",
          src: "badges",
          route: RouteAdm.badges
        },
        {
          title: "Reward",
          src: "reward",
          route: RouteAdm.rewards
        },
      ]
    },
  ];

  return (
    <div className="flex">
      <div
        className={` w-[250px]
          } bg-heritageGreen h-screen py-5 pt-8 relative duration-300 bg-white border-r-2 border-r-lightgrey`}
      >
        <NavLink
        to={RouteAdm.dashboard}
        >
            <img
            alt=""
            src="/assets/images/logoTelkomsel.svg"
            className={` ${!open && "rotate-180"}`}
            // onClick={() => setOpen(!open)}
            />
          </NavLink>
        <ul className="pt-6">
          <div className='flex flex-col justify-between h-screen pb-32'>
            <div>
              {Menus.map((Menu, index) => (
                <>
                  {Menu.hasChild ? (
                    <div
                      key={index}
                      className="flex flex-col font-normal my-1 ml-4 text-black p-2 cursor-pointer hover:bg-white hover:bg-opacity-30"
                    >
                      <div 
                        className="text-sm flex items-center gap-x-1 mb-1" 
                        onClick={() => setShow((val) => val = !val)}
                      >
                        <div className="h-5 w-5">
                          <img
                            src={`/assets/icons/${Menu.src}.png`}
                            alt={`${Menu.title}`}
                          />
                        </div>
                        <span
                          className={`${!open && "hidden"
                            } origin-left duration-200 ml-2`}
                        >
                          {Menu.title}
                        </span>
                        <div
                          className={`ml-14 ${show ? "transition-width duration-300 easy rotate-180" : "transition-width duration-300 easy rotate-0"}`}
                        >
                          <img
                            src={`/assets/icons/arrow-down.svg`}
                            alt={`${Menu.title}`}
                          />
                        </div>
                      </div>
                      {show && (
                        <>
                          {Menu.Childs?.map((arr, indx) => (
                            <NavLink
                              key={indx}
                              to={arr.route}
                              className={"transition-opacity ease-in duration-700 opacity-100 border-l-2 ml-2 pl-4 pt-2"}>
                              <div key={indx} className='text-[12px]'>{arr.title}</div>
                            </NavLink>
                          ))}
                        </>
                      )}
                    </div>
                  ) : (
                    <>
                      <NavLink
                        key={index}
                        to={Menu.route}
                        className="font-normal my-1 ml-4 text-black p-2 cursor-pointer hover:bg-white hover:bg-opacity-30 flex"
                      >
                        <div key={index} className="text-sm flex items-center gap-x-1">
                          <div className="h-5 w-5">
                            <img
                              src={`/assets/icons/${Menu.src}.svg`}
                              alt={`${Menu.title}`}
                            />
                          </div>
                          <span
                            className={`${!open && "hidden"
                              } origin-left duration-200 ml-2`}
                          >
                            {Menu.title}
                          </span>
                        </div>
                      </NavLink>
                    </>
                  )}
                </>
              ))}
            </div>
            <div>
              {/* <div
                onClick={e => undefined}
                className="font-normal my-1 ml-4 text-black p-2 cursor-pointer hover:bg-white hover:bg-opacity-30 flex"
              >

                <div className="text-sm flex items-center gap-x-1">
                  <div className="h-5 w-5">
                    <img
                      src={`/assets/icons/setting.svg`}
                      alt="logout"
                    />
                  </div>
                  <span
                    className={`${!open && "hidden"
                      } origin-left duration-200 ml-2`}
                  >
                    Setting
                  </span>
                </div>
              </div> */}
              <div
                onClick={e => onClickLogout()}
                className="font-normal my-1 ml-4 text-black p-2 cursor-pointer hover:bg-white hover:bg-opacity-30 flex"
              >

                <div className="text-sm flex items-center gap-x-1">
                  <div className="h-5 w-5">
                    <img
                      src={`/assets/icons/signout.svg`}
                      alt="logout"
                    />
                  </div>
                  <span
                    className={`${!open && "hidden"
                      } origin-left duration-200 ml-2`}
                  >
                    Log Out
                  </span>
                </div>
              </div>
              <div
                onClick={e => undefined}
                className="font-normal my-1 ml-4 text-black p-2 cursor-pointer hover:bg-white hover:bg-opacity-30 flex"
              >

                <div className="text-sm flex items-center gap-x-1">
                  <div className="h-10 w-10">
                    <img
                      src={`/assets/images/vincent.svg`}
                      alt="logout"
                    />
                  </div>
                  <span
                    className={`${!open && "hidden"
                      } origin-left duration-200 ml-2`}
                  >
                    <div className='text-[12px] text-grey-400'>{name}</div>
                    <div className='text-[12px] text-grey-400'>{email}</div>
                  </span>
                </div>
              </div>
            </div>

          </div>
        </ul>
      </div>
    </div>
  );
}

export default Sidebar
