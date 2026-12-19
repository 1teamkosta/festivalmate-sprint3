import { useLocation, useNavigate } from "react-router";
import { readPage } from "../utils/pageStorage";

export function useGoBack(fallbackPath?: string) {
  const location = useLocation();
  const navigate = useNavigate();

  function goBack() {
    const page = readPage(location.key);

    if (page?.previousKey && readPage(page.previousKey)) {
      navigate(-1);
    } else if (fallbackPath) {
      navigate(fallbackPath, { replace: true });
    }
  }

  return goBack;
}
