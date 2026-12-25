import { VisitorsOnly } from "../../src/layouts/Gate";
import ResetPage from "../../src/features/auth/ResetPage";

export default function Page() {
  return (
    <VisitorsOnly>
      <ResetPage />
    </VisitorsOnly>
  );
}
