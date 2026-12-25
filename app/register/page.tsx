import { VisitorsOnly } from "../../src/layouts/Gate";
import SignUpPage from "../../src/features/auth/SignUpPage";

export default function Page() {
  return (
    <VisitorsOnly>
      <SignUpPage />
    </VisitorsOnly>
  );
}
