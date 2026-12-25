"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import { changePassword } from "../../lib/endpoints";
import { readMessage } from "../../lib/http";
import { sameAs } from "../../lib/rules";
import { useSession } from "../../providers/SessionProvider";
import TextField from "../../ui/TextField";
import SaveButton from "./SaveButton";

const schema = yup.object({
  currentPassword: yup.string().required("Current password is required"),
  password: yup
    .string()
    .required("New password is required")
    .min(8, "At least 8 characters")
    .matches(/[A-Z]/, "Add an uppercase letter")
    .matches(/[0-9]/, "Add a number")
    .notOneOf([yup.ref("currentPassword")], "New password must be different"),
  rePassword: sameAs("password"),
});

const empty = { currentPassword: "", password: "", rePassword: "" };

const PasswordTab = () => {
  const { signIn, user } = useSession();
  const { register, handleSubmit, reset, formState } = useForm({ mode: "onTouched", resolver: yupResolver(schema), defaultValues: empty });
  const { errors, isSubmitting } = formState;

  const update = async (values) => {
    try {
      const res = await changePassword(values);
      if (res.token) signIn(res.token, res.user ?? user);
      toast.success("Password changed successfully");
      reset(empty);
    } catch (err) {
      toast.error(readMessage(err));
    }
  };

  const props = (name) => ({ field: register(name), error: errors[name]?.message, type: "password" });

  return (
    <form onSubmit={handleSubmit(update)} noValidate className="flex flex-col gap-5 max-w-[560px]">
      <h2 className="text-xl font-bold text-gray-800">Change Password</h2>
      <TextField {...props("currentPassword")} label="Current Password" icon="fa-lock" placeholder="Enter current password" />
      <TextField {...props("password")} label="New Password" icon="fa-key" placeholder="Enter new password" />
      <TextField {...props("rePassword")} label="Confirm New Password" icon="fa-key" placeholder="Confirm new password" />
      <SaveButton busy={isSubmitting}><i className="fa-solid fa-shield-halved"></i> Update Password</SaveButton>
    </form>
  );
};

export default PasswordTab;
