"use client";

import { Link, useNavigate, useSearchParams } from "@/lib/router";
import { useSession } from "../../providers/SessionProvider";
import { useBasket } from "../../providers/BasketProvider";
import ProfileTab from "./ProfileTab";
import AddressesTab from "./AddressesTab";
import PasswordTab from "./PasswordTab";

const sections = {
  profile: { icon: "fa-user", text: "Profile", View: ProfileTab },
  addresses: { icon: "fa-location-dot", text: "Addresses", View: AddressesTab },
  password: { icon: "fa-lock", text: "Change Password", View: PasswordTab },
};

const sideLink = "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold";

const AccountPage = () => {
  const [params, setParams] = useSearchParams();
  const { displayName, user, signOut } = useSession();
  const basket = useBasket();
  const go = useNavigate();
  const key = sections[params.get("tab")] ? params.get("tab") : "profile";
  const { View } = sections[key];

  const leave = () => {
    signOut();
    basket.reset();
    go("/login");
  };

  return (
    <section className="shell py-10">
      <nav className="text-sm text-gray-500 mb-6"><Link to="/" className="hover:text-brand">Home</Link> / <span className="text-gray-800">My Account</span></nav>
      <div className="grid lg:grid-cols-[280px_1fr] gap-8 items-start">
        <aside className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-br from-green-600 to-green-400 p-6 text-white text-center">
            <span className="w-[72px] h-[72px] rounded-full bg-white text-brand text-3xl font-bold flex items-center justify-center mx-auto uppercase">{displayName[0] ?? "U"}</span>
            <p className="font-bold text-lg mt-3">{displayName}</p>
            {user?.email && <p className="text-sm text-white/80">{user.email}</p>}
          </div>
          <nav className="p-3 flex flex-col gap-1">
            {Object.entries(sections).map(([id, { icon, text }]) => (
              <button key={id} onClick={() => setParams({ tab: id })} className={`${sideLink} text-left cursor-pointer transition ${key === id ? "bg-green-50 text-brand" : "text-gray-600 hover:bg-gray-50"}`}>
                <i className={`fa-solid ${icon} w-[18px]`}></i> {text}
              </button>
            ))}
            <Link to="/allorders" className={`${sideLink} text-gray-600 hover:bg-gray-50`}><i className="fa-solid fa-box w-[18px]"></i> My Orders</Link>
            <Link to="/wishlist" className={`${sideLink} text-gray-600 hover:bg-gray-50`}><i className="fa-solid fa-heart w-[18px]"></i> Wishlist</Link>
            <button onClick={leave} className={`${sideLink} text-red-500 hover:bg-red-50 text-left cursor-pointer`}><i className="fa-solid fa-arrow-right-from-bracket w-[18px]"></i> Sign Out</button>
          </nav>
        </aside>
        <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
          <View />
        </div>
      </div>
    </section>
  );
};

export default AccountPage;
