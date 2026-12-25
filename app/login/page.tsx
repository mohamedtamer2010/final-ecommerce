import { VisitorsOnly } from "../../src/layouts/Gate";
import SignInPage from "../../src/features/auth/SignInPage";

export default function Page() {
  return (
    <VisitorsOnly>
      <SignInPage />
    </VisitorsOnly>
  );
}
