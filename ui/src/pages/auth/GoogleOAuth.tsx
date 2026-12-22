import { useEffect } from "react";
import { useNavigate } from "react-router";

function GoogleOAuth() {
  const navigate = useNavigate();

  useEffect(() => {
    // "#token=eyJ..." 에서 토큰만 꺼내기
    const params = new URLSearchParams(window.location.hash.substring(1));
    const token = params.get("token");

    if (token) {
      sessionStorage.__au__=("Bearer " + token);
    }
    navigate("/user", { replace: true }); // 메인으로 이동
  }, []);

  return <p>로그인 중입니다...</p>;
}

export default GoogleOAuth;