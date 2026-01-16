import React, { useContext, useState } from "react";
import { validateEmail } from "../../utils/helper";
import Input from "../../components/input/Input";
import Authlayout from "../../components/Authlayout/Authlayout";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPath";
import { UserContext } from "../../context/UserContext";
import toast from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });
  const {updateUser} =useContext(UserContext);

  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    setErrors({ email: "", password: "" });

    if (!email) {
      setErrors({ email: "Email is required", password: "" });
      return;
    }

    if (!validateEmail(email)) {
      setErrors({ email: "Please enter a valid email address", password: "" });
      return;
    }

    if (!password) {
      setErrors({ email: "", password: "Password is required" });
      return;
    }

    if (password.length < 8) {
      setErrors({
        email: "",
        password: "Password must be at least 8 characters",
      });
      return;
    }
    console.log("Login success:", email, password);

     
  try{
    const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN,{
      email,
      password
    });
    const {token,user}=response.data;

    if(token){
      localStorage.setItem("token",token);
      updateUser(user);
      toast.success("Login Successfully")
      navigate("/dashboard")
    }
  }
catch (error) {
  if (error.response && error.response.data.message) {
    setErrors({
      email: "",
      password: error.response.data.message, // 👈 backend message
    });
  }
}

  
  
  };

  return (
    <Authlayout>
      <div className="lg:w-[70%] md:h-full flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-black">Welcome Back</h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-6">
          Please enter your details to log in
        </p>
        <form onSubmit={handleLogin}>
          <Input
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            label="Email Address"
            type="text"
            placeholder="john@example.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}

          <Input
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            label="Password"
            type="password"
            placeholder="Min 8 Character"
          />

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}

          <button type="submit" className="btn-primary ">
            LOGIN
          </button>

          <p className="mt-5 ">
            Don't have an account?{" "}
            <Link className="font-medium text-primary underline" to="/signup">
              SignUp
            </Link>
          </p>
        </form>
      </div>
    </Authlayout>
  );
};

export default Login;
