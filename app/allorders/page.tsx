import { MembersOnly } from "../../src/layouts/Gate";
import OrdersPage from "../../src/features/orders/OrdersPage";

export default function Page() {
  return (
    <MembersOnly>
      <OrdersPage />
    </MembersOnly>
  );
}
