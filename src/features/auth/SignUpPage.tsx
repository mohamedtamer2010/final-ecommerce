"use client";

import { Link } from "@/lib/router";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import { signUp } from "../../lib/endpoints";
import { readMessage } from "../../lib/http";
import { egyptPhone, emailRule, sameAs, strongPassword } from "../../lib/rules";
import { useSession } from "../../providers/SessionProvider";
import TextField from "../../ui/TextField";
import SocialButtons from "../../ui/SocialButtons";
import SubmitButton from "../../ui/SubmitButton";
import StrengthBar from "./StrengthBar";

const schema = yup.object({
  name: yup.string().trim().required("Name is required").min(3, "Name must be at least 3 characters").max(30, "Name is too long"),
  email: emailRule,
  password: strongPassword,
  rePassword: sameAs("password"),
  phone: egyptPhone,
  terms: yup.boolean().oneOf([true], "You must accept the terms"),
});

const reasons = [
  ["fa-star", "Premium Quality", "Premium quality products sourced from trusted suppliers."],
  ["fa-truck-fast", "Fast Delivery", "Same-day delivery available in most areas"],
  ["fa-shield-halved", "Secure Shopping", "Your data and payments are completely secure"],
];

const SignUpPage = () => {
  const session = useSession();
  const { register, handleSubmit, watch, formState } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema),
    defaultValues: { name: "", email: "", password: "", rePassword: "", phone: "", terms: false },
  });
  const { errors, isSubmitting } = formState;
  const password = watch("password");

  const submit = async ({ terms, ...body }) => {
    try {
      const res = await signUp(body);
      session.signIn(res.token, res.user);
      toast.success("Account created successfully!");
    } catch (err) {
      toast.error(readMessage(err));
    }
  };

  const field = (name) => ({ field: register(name), error: errors[name]?.message });

  return (
    <section className="shell py-12 grid lg:grid-cols-2 gap-12 items-start">
      <div className="hidden lg:block pt-6">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to <span className="text-brand">FreshCart</span></h1>
        <p className="text-gray-500 mt-3 text-lg">Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.</p>
        <div className="flex flex-col gap-6 mt-10">
          {reasons.map(([icon, title, text]) => (
            <div key={title} className="flex items-start gap-4">
              <span className="w-[48px] h-[48px] rounded-full bg-green-100 text-brand flex items-center justify-center shrink-0"><i className={`fa-solid ${icon}`}></i></span>
              <div>
                <h3 className="font-bold text-gray-800">{title}</h3>
                <p className="text-sm text-gray-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mt-10">
          <div className="flex items-center gap-3">
            <span className="w-[48px] h-[48px] rounded-full bg-gradient-to-br from-green-400 to-green-600 text-white font-bold flex items-center justify-center">SJ</span>
            <div>
              <p className="font-bold text-gray-800">Sarah Johnson</p>
              <p className="text-amber-400 text-sm">★★★★★</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 italic mt-4">"FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10 max-w-[540px] w-full mx-auto">
        <div className="text-center mb-7">
          <h2 className="text-3xl font-bold text-gray-800">Create Your Account</h2>
          <p className="text-sm text-gray-500 mt-1">Start your fresh journey with us today</p>
        </div>
        <SocialButtons inline />
        <div className="flex items-center gap-3 my-6 text-xs text-gray-400"><span className="flex-1 h-px bg-gray-200"></span>or<span className="flex-1 h-px bg-gray-200"></span></div>
        <form onSubmit={handleSubmit(submit)} noValidate className="flex flex-col gap-5">
          <TextField {...field("name")} label="Name*" icon="fa-user" placeholder="Ali" />
          <TextField {...field("email")} label="Email*" icon="fa-envelope" type="email" placeholder="ali@example.com" />
          <div>
            <TextField {...field("password")} label="Password*" icon="fa-lock" type="password" placeholder="Create a strong password" />
            <StrengthBar value={password} />
            {!errors.password && <p className="text-xs text-gray-400 mt-1">Must be at least 8 characters with numbers and symbols</p>}
          </div>
          <TextField {...field("rePassword")} label="Confirm Password*" icon="fa-lock" type="password" placeholder="Confirm your password" />
          <TextField {...field("phone")} label="Phone Number*" icon="fa-phone" type="tel" placeholder="01xxxxxxxxx" />
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" {...register("terms")} className="accent-green-600 w-[16px] h-[16px]" />
              I agree to the <Link to="/contact" className="text-brand font-semibold">Terms of Service</Link> and <Link to="/contact" className="text-brand font-semibold">Privacy Policy</Link> *
            </label>
            {errors.terms && <p className="text-xs text-red-500 mt-1">{errors.terms.message}</p>}
          </div>
          <SubmitButton busy={isSubmitting} busyText="Creating Account...">
            <i className="fa-solid fa-user-plus"></i> Create My Account
          </SubmitButton>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">Already have an account? <Link to="/login" className="text-brand font-semibold hover:text-brand-dark">Sign In</Link></p>
      </div>
    </section>
  );
};

export default SignUpPage;
