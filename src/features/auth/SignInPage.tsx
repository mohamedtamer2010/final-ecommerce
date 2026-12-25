"use client";

import { useState } from "react";
import { Link } from "@/lib/router";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import { signIn } from "../../lib/endpoints";
import { readMessage } from "../../lib/http";
import { emailRule } from "../../lib/rules";
import { useSession } from "../../providers/SessionProvider";
import TextField from "../../ui/TextField";
import SocialButtons from "../../ui/SocialButtons";
import SubmitButton from "../../ui/SubmitButton";
import Artwork from "../../ui/Artwork";

const schema = yup.object({ email: emailRule, password: yup.string().required("Password is required") });
const perks = [["fa-truck", "Free Delivery"], ["fa-shield-halved", "Secure Payment"], ["fa-clock", "24/7 Support"]];
const trust = [["fa-lock", "SSL Secured"], ["fa-users", "50K+ Users"], ["fa-star", "4.9 Rating"]];

const SignInPage = () => {
  const session = useSession();
  const [failure, setFailure] = useState("");
  const { register, handleSubmit, formState } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema),
    defaultValues: { email: "", password: "" },
  });
  const { errors, isSubmitting } = formState;

  const submit = async (values) => {
    setFailure("");
    try {
      const res = await signIn(values);
      session.signIn(res.token, res.user);
      toast.success(`Welcome back, ${res.user?.name ?? ""}!`);
    } catch (err) {
      const text = readMessage(err);
      setFailure(text);
      toast.error(text);
    }
  };

  return (
    <section className="shell py-12 grid lg:grid-cols-2 gap-12 items-center">
      <div className="hidden lg:block text-center">
        <Artwork />
        <h2 className="text-3xl font-bold text-gray-800 mt-8">FreshCart - Your One-Stop Shop for Fresh Products</h2>
        <p className="text-gray-500 mt-3 max-w-md mx-auto">Join thousands of happy customers who trust FreshCart for their daily grocery needs</p>
        <div className="flex justify-center gap-6 mt-5 text-sm text-gray-500">
          {perks.map(([icon, text]) => <span key={text}><i className={`fa-solid ${icon} text-brand mr-2`}></i>{text}</span>)}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10 max-w-[520px] w-full mx-auto">
        <div className="text-center mb-7">
          <h1 className="text-3xl font-bold"><span className="text-brand">Fresh</span>Cart</h1>
          <h2 className="text-xl font-bold text-gray-800 mt-2">Welcome Back!</h2>
          <p className="text-sm text-gray-500 mt-1">Sign in to continue your fresh shopping experience</p>
        </div>
        <SocialButtons />
        <div className="flex items-center gap-3 my-6 text-xs text-gray-400"><span className="flex-1 h-px bg-gray-200"></span>OR CONTINUE WITH EMAIL<span className="flex-1 h-px bg-gray-200"></span></div>
        {failure && <div className="mb-5 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm px-4 py-3"><i className="fa-solid fa-circle-exclamation mr-2"></i>{failure}</div>}
        <form onSubmit={handleSubmit(submit)} noValidate className="flex flex-col gap-5">
          <TextField field={register("email")} error={errors.email?.message} label="Email Address" icon="fa-envelope" type="email" placeholder="Enter your email" />
          <TextField
            field={register("password")}
            error={errors.password?.message}
            label="Password"
            icon="fa-lock"
            type="password"
            placeholder="Enter your password"
            aside={<Link to="/forgot-password" className="text-xs font-semibold text-brand hover:text-brand-dark">Forgot Password?</Link>}
          />
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input type="checkbox" defaultChecked className="accent-green-600 w-[16px] h-[16px]" /> Keep me signed in
          </label>
          <SubmitButton busy={isSubmitting} busyText="Signing In...">Sign In</SubmitButton>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">New to FreshCart? <Link to="/register" className="text-brand font-semibold hover:text-brand-dark">Create an account</Link></p>
        <div className="flex justify-center gap-5 mt-5 text-xs text-gray-400">
          {trust.map(([icon, text]) => <span key={text}><i className={`fa-solid ${icon} mr-1`}></i>{text}</span>)}
        </div>
      </div>
    </section>
  );
};

export default SignInPage;
