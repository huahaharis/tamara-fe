import React, { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import RouteAdm from "../../services/routeAdm";
import { Form, Input, Checkbox } from "antd";
import RouteName from "../../helper/routeName";
import AuthRepo from "../../repositores/authRepo/LoginRepo";
import RouteTalent from "../../services/RouteTalent";
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';

const Login = () => {

  const [disable, setDisable] = useState(false)
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const keyupEvent = (e) => {
    if (e.charCode === 13) {
      loginUser()
    }
  }

  const loginUser = async () => {
    setDisable(true)
    Swal.fire({
      title: "Process",
      toast: true,
      text: "Please wait a moment...",
      position: 'top-end',
      showConfirmButton: false,
      timer: 2000,
    })

    try {
      const { data } = await AuthRepo.loginUser({ email, password})
      if (data.status == 404) {
        Swal.fire({
          title: "Login Failed",
          toast: true,
          text: data.message,
          position: 'top-end',
          showConfirmButton: false,
          timer: 2000,
          color: '#DD0000'
        })
      }
      
      const res = data.data
      localStorage.setItem("token", res.access_token)
      localStorage.setItem("refresh_token", res.refresh_token)
      localStorage.setItem("name", res.user.fullname)

      const role = res.user.roles[0]
      if (role.name == "ROLE_ADMIN") {
        navigate(RouteAdm.dashboard)
      } else {
        navigate(RouteTalent.dashboard)
      }
    } catch (error) {
      const err = error.response
      if (err) {
        Swal.fire({
          toast: true,
          text: err.message,
        })
      }
    } finally {
      setDisable(false)
    }
  }

  return (
    <>
      <div className="flex justify-center">
        <img
          src="/assets/images/logoTelkomsel.svg"
          alt="telkom-logo"
          className="mb-8"
        />
      </div>
      <div className="text-xl md:text-3xl font-bold text-[#4C4C4C] mb-4">
        Login
      </div>
      <div className="text-xs md:text-base text-[#B4B4B4] mb-5">
        Welcome back! Please enter your details.
      </div>
      {/* main */}
      <Form form={form} layout="vertical" autoComplete="off">
        <Form.Item
          name="email"
          label="Email"
          className="mb-3 font-medium"
        >
          <Input 
            type="email" 
            placeholder="Enter your email" 
            value={email} 
            onKeyUp={(e) => keyupEvent(e)}
            onChange={(e) => setEmail(e.target.value)} 
          />
        </Form.Item>
        <Form.Item
          name="password"
          label="Password"
          className="mb-3 font-medium"
        >
          <Input.Password
            value={password}
            placeholder="Enter your password"
            onKeyUp={(e) => keyupEvent(e)}
            onChange={(e) => setPassword(e.target.value)}
            iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
          />
        </Form.Item>
        <div className="flex justify-between items-center mb-6">
          <Checkbox>
            <span className="font-medium">
              Remember me
            </span>
          </Checkbox>
          <div className="text-[#DD0000] font-bold cursor-pointer" onClick={() => navigate(RouteName.forgotPassword)}>
            Forgot Password?
          </div>
        </div>
        <Form.Item>
          <button
            onClick={() => loginUser()}
            className={`w-full bg-[#DD0000] py-2 rounded-md text-white font-semibold ${disable ? 'pointer-events-none opacity-50' : ''}`}
          >
            Log in
          </button>
        </Form.Item>
      </Form>
      {/* end main */}
    </>
  );
};

export default Login;
