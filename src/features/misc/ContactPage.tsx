"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import PageHero from "../../ui/PageHero";

const schema = yup.object({
  name: yup.string().trim().required("Name is required").min(3, "Name is too short"),
  email: yup.string().required("Email is required").email("Enter a valid email"),
  subject: yup.string().required("Choose a subject"),
  message: yup.string().trim().required("Message is required").min(10, "Message is too short"),
});

const channels = [
  { icon: "fa-phone", title: "Phone", note: "Mon-Fri from 8am to 6pm", value: "+1 (800) 123-4567" },
  { icon: "fa-envelope", title: "Email", note: "We'll respond within 24 hours", value: "support@freshcart.com" },
  { icon: "fa-location-dot", title: "Office", note: "123 Commerce Street", value: "New York, NY 10001" },
  { icon: "fa-clock", title: "Business Hours", note: "Monday - Friday: 8am - 6pm", value: "Saturday: 9am - 4pm" },
];

const subjects = ["Order Inquiry", "Shipping & Delivery", "Returns & Refunds", "Payment Issue", "Other"];
const socials = ["fa-facebook-f", "fa-x-twitter", "fa-instagram", "fa-linkedin-in"];

const ContactPage = () => {
  const { register, handleSubmit, reset, formState } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });
  const { errors } = formState;

  const send = () => {
    toast.success("Message sent! We'll get back to you soon.");
    reset();
  };

  const look = (name) => `w-full rounded-xl border bg-white px-4 text-sm outline-none transition ${errors[name] ? "border-red-400" : "border-gray-200 focus:border-brand"}`;
  const problem = (name) => errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name].message}</p>;

  return (
    <>
      <PageHero icon="fa-headset" title="Contact Us" subtitle="We'd love to hear from you. Get in touch with our team." steps={[{ label: "Contact Us" }]} />
      <section className="shell py-10 grid lg:grid-cols-[340px_1fr] gap-8 items-start">
        <div className="flex flex-col gap-4">
          {channels.map((c) => (
            <div key={c.title} className="bg-white rounded-xl border border-gray-100 p-5 flex gap-4">
              <span className="w-[44px] h-[44px] rounded-xl bg-green-50 text-brand flex items-center justify-center shrink-0"><i className={`fa-solid ${c.icon}`}></i></span>
              <div>
                <h3 className="font-bold text-gray-800">{c.title}</h3>
                <p className="text-xs text-gray-500">{c.note}</p>
                <p className="text-sm text-brand font-semibold mt-1">{c.value}</p>
              </div>
            </div>
          ))}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-gray-800 mb-3">Follow Us</h3>
            <div className="flex gap-2">
              {socials.map((icon) => (
                <a key={icon} href="#" className="w-[38px] h-[38px] rounded-full bg-gray-100 text-gray-600 hover:bg-brand hover:text-white flex items-center justify-center transition"><i className={`fa-brands ${icon} text-sm`}></i></a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <form onSubmit={handleSubmit(send)} noValidate className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-[44px] h-[44px] rounded-xl bg-brand text-white flex items-center justify-center"><i className="fa-solid fa-paper-plane"></i></span>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Send us a Message</h2>
                <p className="text-sm text-gray-500">Fill out the form and we'll get back to you</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="text-sm font-semibold text-gray-700">Full Name</label><input {...register("name")} placeholder="John Doe" className={`${look("name")} h-[46px] mt-2`} />{problem("name")}</div>
              <div><label className="text-sm font-semibold text-gray-700">Email Address</label><input {...register("email")} placeholder="john@example.com" className={`${look("email")} h-[46px] mt-2`} />{problem("email")}</div>
            </div>
            <div className="mt-4">
              <label className="text-sm font-semibold text-gray-700">Subject</label>
              <select {...register("subject")} className={`${look("subject")} h-[46px] mt-2 cursor-pointer`}>
                <option value="">Select a subject</option>
                {subjects.map((s) => <option key={s}>{s}</option>)}
              </select>
              {problem("subject")}
            </div>
            <div className="mt-4">
              <label className="text-sm font-semibold text-gray-700">Message</label>
              <textarea rows={5} {...register("message")} placeholder="How can we help you?" className={`${look("message")} py-3 mt-2 resize-none`}></textarea>
              {problem("message")}
            </div>
            <button type="submit" className="mt-5 h-[48px] px-8 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center gap-2 cursor-pointer"><i className="fa-solid fa-paper-plane"></i> Send Message</button>
          </form>
          <div className="bg-green-50 border border-green-100 rounded-2xl p-6 flex gap-4">
            <span className="w-[44px] h-[44px] rounded-xl bg-white text-brand flex items-center justify-center shrink-0"><i className="fa-solid fa-circle-question"></i></span>
            <div>
              <h3 className="font-bold text-gray-800">Looking for quick answers?</h3>
              <p className="text-sm text-gray-500">Check out our Help Center for frequently asked questions about orders, shipping, returns, and more.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
