"use client";

import { useState } from "react";
import { Link } from "@/lib/router";
import { useBasket } from "../../providers/BasketProvider";
import { useSession } from "../../providers/SessionProvider";
import { egp } from "../../lib/format";
import DeleteDialog from "../../ui/DeleteDialog";
import Spinner from "../../ui/Spinner";
import EmptyState from "../../ui/EmptyState";
import BasketLine from "./BasketLine";
import Summary from "./Summary";

const FREE_LIMIT = 500;

const ShippingMeter = ({ total }: any) => {
  const remaining = Math.max(0, FREE_LIMIT - total);
  const percent = Math.min(100, (total / FREE_LIMIT) * 100);
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <p className="text-sm text-gray-600 mb-3">
        {remaining > 0 ? (
          <>Add <b className="text-brand">{egp(remaining)}</b> more to get <b>free shipping</b></>
        ) : (
          <><i className="fa-solid fa-truck text-brand mr-2"></i>You qualify for <b className="text-brand">free shipping!</b></>
        )}
      </p>
      <div className="h-[8px] bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full transition-all duration-500" style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
};

const BasketPage = () => {
  const basket = useBasket();
  const { isAuthed } = useSession();
  const [removing, setRemoving] = useState(null);
  const [wiping, setWiping] = useState(false);
  const { items, total, count, loading, pending } = basket;

  if (loading && !items.length) return <Spinner page label="Loading your cart..." />;

  if (!items.length) {
    return (
      <div className="shell">
        <EmptyState icon="fa-cart-shopping" title="Your cart is empty" text="Looks like you haven't added anything to your cart yet. Start exploring our products!" cta="Start Shopping" />
      </div>
    );
  }

  const confirmRemove = async () => {
    await basket.remove(removing._id);
    setRemoving(null);
  };

  const confirmWipe = async () => {
    await basket.empty();
    setWiping(false);
  };

  return (
    <section className="shell py-10">
      <nav className="text-sm text-gray-500 mb-4"><Link to="/" className="hover:text-brand">Home</Link> / <span className="text-gray-800">Shopping Cart</span></nav>
      <div className="flex items-center gap-3 mb-2">
        <span className="w-[44px] h-[44px] rounded-xl bg-brand text-white flex items-center justify-center"><i className="fa-solid fa-cart-shopping"></i></span>
        <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>
      </div>
      <p className="text-sm text-gray-500 mb-8">You have <b className="text-brand">{count} {count === 1 ? "item" : "items"}</b> in your cart</p>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
        <div className="flex flex-col gap-4">
          <ShippingMeter total={total} />
          {items.map((line) => (
            <BasketLine
              key={line._id}
              line={line}
              working={pending[line._id]}
              onQty={(n) => basket.setQty(line._id, n)}
              onAskRemove={() => setRemoving(line)}
            />
          ))}
          <div className="flex items-center justify-between mt-2">
            <Link to="/products" className="text-sm font-semibold text-brand hover:text-brand-dark"><i className="fa-solid fa-arrow-left mr-2"></i>Continue Shopping</Link>
            <button onClick={() => setWiping(true)} className="text-sm text-gray-500 hover:text-red-500 cursor-pointer"><i className="fa-solid fa-trash-can mr-2"></i>Clear all items</button>
          </div>
        </div>
        <Summary total={total} count={count} isAuthed={isAuthed} />
      </div>

      <DeleteDialog
        show={!!removing}
        heading="Remove Item?"
        message={`Remove ${removing?.title ?? "this item"} from your cart?`}
        onCancel={() => setRemoving(null)}
        onOk={confirmRemove}
        working={removing && pending[removing._id]}
      />
      <DeleteDialog
        show={wiping}
        heading="Clear Cart?"
        message="All items will be removed from your cart. This cannot be undone."
        okText="Clear All"
        onCancel={() => setWiping(false)}
        onOk={confirmWipe}
        working={loading}
      />
    </section>
  );
};

export default BasketPage;
