import React from "react";
import Login from "../pages/auth/Login";
import AuthLayout from "../components/auth/AuthLayout";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ActivateAccount from "../pages/auth/ActivateAccount";
import RouteName from "../helper/routeName";
import ListMasterEvent from "../pages/admin/master/Events/ListMasterEvent";
import MasterEvent from "../pages/admin/master/Events/MasterEvent";
import { BrowserRouter, Route, Routes } from "react-router-dom";

// admin
import RouteAdm from "../services/routeAdm";
import Dashboard from "../pages/admin/dashboard/Dashboard";
import AdminLayout from '../components/adminPage/AdminLayout';
import Leaderboard from '../pages/admin/leaderboard/Leaderboard';
import Task from '../pages/admin/dataMaster/task/Index';
import AddTask from '../pages/admin/dataMaster/task/AddTask';
import UserManagement from '../pages/admin/user-mgmt/TabIndex';
import CertificateTemplate from '../pages/admin/cerificateTemplate/Index';
import Badges from '../pages/admin/badges';
import CertificateIssued from '../pages/admin/master/CertificateIssued/index';
import RedeemHistory from '../pages/admin/redeemHistory';
import Rewards from '../pages/admin/rewards';

// talent Side
import RouteTalent from "../services/RouteTalent";
import DashboardTalent from "../pages/talent/dashboard/Dashboard";
import TalentLeaderboard from "../pages/talent/leaderboard/Leaderboard";
import Reward from "../pages/talent/rewardTalent/Reward";
import Sertifikat from "../pages/talent/certificate/Certificate";
import CertificateTalent from "../pages/talent/certificate/CertificateTalent";
import CertificateDetails from "../pages/talent/certificate/CertificateDetail";
import TalentLayout from "../components/talentPage/TalentLayout";
import { JourneyRoutes } from "../modules/journey/pages/router";

const Base = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<AuthLayout />}>
            <Route path={RouteName.login} element={<Login />} />
            <Route
              path={RouteName.activateAccount}
              element={<ActivateAccount />}
            />
            <Route
              path={RouteName.forgotPassword}
              element={<ForgotPassword />}
            />
            <Route
              path={RouteName.setNewPassword}
              element={<ActivateAccount />}
            />
          </Route>

          <Route element={<AdminLayout />}>
              <Route path={RouteAdm.dashboard} element={<Dashboard />} />
              <Route path={RouteAdm.masterEvent} element={<ListMasterEvent />} />
              <Route path={RouteAdm.event} element={<MasterEvent /> } />
              <Route path={RouteAdm.leaderboard} element={<Leaderboard />} />
              <Route path={RouteAdm.userManagement} element={<UserManagement />} />
              <Route path={RouteAdm.task} element={<Task />} />
              <Route path={RouteAdm.addTask} element={<AddTask />} />
              <Route path={RouteAdm.leaderboard} element={<Leaderboard />} />
              <Route path={RouteAdm.certificateTemplate} element={<CertificateTemplate />} />
              <Route path={RouteAdm.badges} element={<Badges />} />
              <Route path={RouteAdm.certificateIssued} element={<CertificateIssued />} />
              <Route path={RouteAdm.redeemHistory} element={<RedeemHistory />} />
              <Route path={RouteAdm.rewards} element={<Rewards />} />
          </Route>

          <Route element={<TalentLayout />}>
            <Route path={RouteTalent.dashboard} element={<DashboardTalent />} />
            <Route path={RouteTalent.leaderboard} element={<TalentLeaderboard />} />
            <Route path={RouteTalent.reward} element={<Reward />} />
            <Route path={RouteTalent.certificate} element={<CertificateTalent/>} />
            <Route path={RouteTalent.certificateDetail} element={<CertificateDetails/>} />
            <Route path={JourneyRoutes.BasePath}>
              {JourneyRoutes.Pages.map((page, key) => (
                <Route key={key} path={page.url} element={page.component} />
              ))}
            </Route>
          </Route>

          <Route path={JourneyRoutes.BasePath}>
            <Route
              path={JourneyRoutes.QuizPage.url}
              element={JourneyRoutes.QuizPage.component}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default Base;
