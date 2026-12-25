"use client";

import { useState } from "react";
import { Link, useNavigate } from "@/lib/router";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import { checkResetCode, sendResetCode, setNewPassword } from "../../lib/endpoints";
import { readMessage } from "../../lib/http";
import { emailRule, sameAs } from "../../lib/rules";
import { useSession } from "../../providers/SessionProvider";
import TextField from "../../ui/TextField";
import SubmitButton from "../../ui/SubmitButton";

const stages = [
  { name: "Email", icon: "fa-envelope-open-text", heading: "Forgot Password?" },
  { name: "Verify Code", icon: "fa-shield-halved", heading: "Check Your Email" },
  { name: "New Password", icon: "fa-key", heading: "Set New Password" },
];

const schemas = [
  yup.object({ email: emailRule }),
  yup.object({ resetCode: yup.string().required("Code is required").matches(/^[0-9]{4,6}$/, "Enter the code from your email") }),
  yup.object({
    newPassword: yup.string().required("Password is required").min(8, "At least 8 characters").matches(/[A-Z]/, "Add an uppercase letter").matches(/[0-9]/, "Add a number"),
    confirm: sameAs("newPassword"),
  }),
];

const useStageForm = (index) =>
  useForm<any>({ mode: "onTouched", resolver: yupResolver(schemas[index] as any) as any });

const Progress = ({ current }: any) => (
  <div className="grid grid-cols-3 mb-8 relative">
    <span className="absolute top-[16px] left-[16.66%] right-[16.66%] h-[2px] bg-gray-200"></span>
    <span className="absolute top-[16px] left-[16.66%] h-[2px] bg-brand transition-all duration-500" style={{ width: `${current * 33.33}%` }}></span>
    {stages.map(({ name }, i) => {
      const reached = i <= current;
      return (
        <div key={name} className="relative flex flex-col items-center gap-1">
          <span className={`w-[32px] h-[32px] rounded-full text-sm font-bold flex items-center justify-center transition ${reached ? "bg-brand text-white" : "bg-gray-100 text-gray-400"} ${i === current ? "ring-4 ring-green-100" : ""}`}>
            {i < current ? <i className="fa-solid fa-check"></i> : i + 1}
          </span>
          <span className={`text-[11px] font-semibold ${reached ? "text-brand" : "text-gray-400"}`}>{name}</span>
        </div>
      );
    })}
  </div>
);

const ResetPage = () => {
  const session = useSession();
  const go = useNavigate();
  const [stage, setStage] = useState(0);
  const [address, setAddress] = useState("");
  const [busy, setBusy] = useState(false);

  const mailForm = useStageForm(0);
  const codeForm = useStageForm(1);
  const passForm = useStageForm(2);

  const attempt = async (job) => {
    setBusy(true);
    try {
      await job();
    } catch (err) {
      toast.error(readMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const onMail = ({ email }: any) =>
    attempt(async () => {
      const res = await sendResetCode(email);
      setAddress(email);
      toast.success(res.message ?? "Reset code sent to your email");
      setStage(1);
    });

  const onCode = ({ resetCode }: any) =>
    attempt(async () => {
      await checkResetCode(resetCode);
      toast.success("Code verified");
      setStage(2);
    });

  const onPassword = ({ newPassword }: any) =>
    attempt(async () => {
      const res = await setNewPassword({ email: address, newPassword });
      toast.success("Password reset successfully!");
      if (res.token) session.signIn(res.token, { email: address });
      else go("/login", { replace: true });
    });

  const resend = () =>
    attempt(async () => {
      await sendResetCode(address);
      toast.success("A new code was sent");
    });

  const descriptions = [
    "No worries! Enter your email and we'll send you a reset code.",
    <>We sent a verification code to <b className="text-gray-800">{address}</b></>,
    "Your new password must be different from previous passwords.",
  ];

  const err = (form, name) => form.formState.errors[name]?.message;

  return (
    <section className="shell py-14">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10 max-w-[520px] mx-auto">
        <div className="text-center mb-8">
          <span className="w-[64px] h-[64px] rounded-2xl bg-green-50 text-brand flex items-center justify-center mx-auto mb-4">
            <i className={`fa-solid ${stages[stage].icon} text-2xl`}></i>
          </span>
          <h1 className="text-2xl font-bold text-gray-800">{stages[stage].heading}</h1>
          <p className="text-sm text-gray-500 mt-2">{descriptions[stage]}</p>
        </div>

        <Progress current={stage} />

        {stage === 0 && (
          <form onSubmit={mailForm.handleSubmit(onMail)} noValidate className="flex flex-col gap-5">
            <TextField field={mailForm.register("email")} error={err(mailForm, "email")} label="Email Address" icon="fa-envelope" type="email" placeholder="Enter your email" />
            <SubmitButton busy={busy}><i className="fa-solid fa-paper-plane"></i> Send Reset Code</SubmitButton>
          </form>
        )}
        {stage === 1 && (
          <form onSubmit={codeForm.handleSubmit(onCode)} noValidate className="flex flex-col gap-5">
            <TextField field={codeForm.register("resetCode")} error={err(codeForm, "resetCode")} label="Verification Code" icon="fa-hashtag" placeholder="Enter the 6-digit code" />
            <SubmitButton busy={busy}><i className="fa-solid fa-check"></i> Verify Code</SubmitButton>
            <button type="button" onClick={resend} className="text-sm text-gray-500 hover:text-brand cursor-pointer">
              Didn't receive the code? <span className="font-semibold text-brand">Resend</span>
            </button>
          </form>
        )}
        {stage === 2 && (
          <form onSubmit={passForm.handleSubmit(onPassword)} noValidate className="flex flex-col gap-5">
            <TextField field={passForm.register("newPassword")} error={err(passForm, "newPassword")} label="New Password" icon="fa-lock" type="password" placeholder="Enter new password" />
            <TextField field={passForm.register("confirm")} error={err(passForm, "confirm")} label="Confirm Password" icon="fa-lock" type="password" placeholder="Confirm new password" />
            <SubmitButton busy={busy}><i className="fa-solid fa-key"></i> Reset Password</SubmitButton>
          </form>
        )}

        <Link to="/login" className="block text-center text-sm text-gray-500 hover:text-brand mt-6"><i className="fa-solid fa-arrow-left mr-2"></i>Back to Sign In</Link>
      </div>
    </section>
  );
};

export default ResetPage;
