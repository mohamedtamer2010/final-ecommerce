"use client";

import { Link } from "@/lib/router";
import { useQuery } from "@tanstack/react-query";
import { getUserOrders } from "../../lib/endpoints";
import { useSession } from "../../providers/SessionProvider";
import Spinner from "../../ui/Spinner";
import EmptyState from "../../ui/EmptyState";
import OrderCard from "./OrderCard";

const newestFirst = (a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

const OrdersPage = () => {
  const { userId } = useSession();
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ["my-orders", userId],
    queryFn: () => getUserOrders(userId),
    enabled: !!userId,
  });
  const orders = data.toSorted(newestFirst);

  let content = (
    <div className="flex flex-col gap-5">
      {orders.map((order) => <OrderCard key={order._id} order={order} />)}
    </div>
  );
  if (!orders.length) content = <EmptyState icon="fa-box-open" title="No orders yet" text="When you place an order, it will appear here." cta="Start Shopping" />;
  if (isError) content = <EmptyState icon="fa-triangle-exclamation" title="Could not load orders" cta="Try Again" onClick={() => location.reload()} />;
  if (isLoading) content = <Spinner label="Loading your orders..." />;

  return (
    <section className="shell py-10">
      <nav className="text-sm text-gray-500 mb-4"><Link to="/" className="hover:text-brand">Home</Link> / <span className="text-gray-800">My Orders</span></nav>
      <div className="flex items-center gap-3 mb-8">
        <span className="w-[44px] h-[44px] rounded-xl bg-brand text-white flex items-center justify-center"><i className="fa-solid fa-box"></i></span>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">My Orders</h1>
          <p className="text-sm text-gray-500">Track and manage your orders</p>
        </div>
      </div>
      {content}
    </section>
  );
};

export default OrdersPage;
