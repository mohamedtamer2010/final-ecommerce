import { MembersOnly } from "../../src/layouts/Gate";
import AccountPage from "../../src/features/account/AccountPage";

export default function Page() {
  return (
    <MembersOnly>
      <AccountPage />
    </MembersOnly>
  );
}
