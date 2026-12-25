"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import { editProfile } from "../../lib/endpoints";
import { readMessage } from "../../lib/http";
import { emailRule } from "../../lib/rules";
import { useSession } from "../../providers/SessionProvider";
import TextField from "../../ui/TextField";
import SaveButton from "./SaveButton";

const schema = yup.object({
  name: yup.string().trim().required("Name is required").min(3, "Name must be at least 3 characters"),
  email: emailRule,
  phone: yup.string().matches(/^(01[0125][0-9]{8})?$/, "Enter a valid Egyptian phone number"),
});

const ProfileTab = () => {
  const { user, displayName, patchUser } = useSession();
  const current = { name: user?.name ?? displayName, email: user?.email ?? "", phone: user?.phone ?? "" };
  const { register, handleSubmit, formState } = useForm({ mode: "onTouched", resolver: yupResolver(schema) as any, values: current });
  const { errors, isSubmitting } = formState;

  const save = async (values) => {
    const changed = Object.fromEntries(
      Object.entries(values).filter(([key, value]) => value && value !== current[key])
    );
    if (!Object.keys(changed).length) {
      toast("Nothing to update", { icon: "ℹ️" });
      return;
    }
    try {
      const res = await editProfile(changed);
      patchUser({ ...changed, ...res.user });
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(readMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit(save)} noValidate className="flex flex-col gap-5 max-w-[560px]">
      <h2 className="text-xl font-bold text-gray-800">Profile Information</h2>
      <TextField field={register("name")} error={errors.name?.message} label="Full Name" icon="fa-user" placeholder="Your name" />
      <TextField field={register("email")} error={errors.email?.message} label="Email Address" icon="fa-envelope" type="email" placeholder="you@example.com" />
      <TextField field={register("phone")} error={errors.phone?.message} label="Phone Number" icon="fa-phone" placeholder="01xxxxxxxxx" />
      <SaveButton busy={isSubmitting}><i className="fa-solid fa-floppy-disk"></i> Save Changes</SaveButton>
    </form>
  );
};

export default ProfileTab;
