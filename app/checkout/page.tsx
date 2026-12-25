import { MembersOnly } from "../../src/layouts/Gate";
import CheckoutPage from "../../src/features/checkout/CheckoutPage";

export default function Page() {
  return (
    <MembersOnly>
      <CheckoutPage />
    </MembersOnly>
  );
}
