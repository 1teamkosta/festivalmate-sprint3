import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "react-router";
import Button from "../../components/common/Button";
import TextField from "../../components/common/TextField";
import Header from "../../components/layout/Header";
import { useGoBack } from "../../hooks/useGoBack";
import "./login.css";
import axios from "axios";
import { login } from "../../utils/authApi";
import { useState } from "react";
import { useNavigate } from "react-router";

const handleGoogleLogin = () => {
  window.location.href =
    import.meta.env.VITE_API_BASE_URL + "/oauth2/authorization/google";
};

// function Login(props: { passwordError?: boolean }) {
function Login() {
  const goBack = useGoBack("/");
  const navigate = useNavigate();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  async function handleLogin() {
    if (!id || !password) {
      setLoginError("아이디와 비밀번호를 입력해 주세요");
      return;
    }

    try {
      await login(id, password); // 토큰 저장까지 해 줌
      navigate("/", { replace: true });
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        setLoginError("아이디 또는 비밀번호가 일치하지 않습니다");
      } else {
        setLoginError("로그인에 실패했습니다. 잠시 후 다시 시도해 주세요");
      }
    }
  }

  return (
    <>
      <Header />
      <main className="login-page">
        <div className="login-heading">
          <h1>로그인</h1>
          <button type="button" className="login-close" onClick={goBack}>
            <HugeiconsIcon icon={Cancel01Icon} size={32} strokeWidth={2} />
          </button>
        </div>

        <div className="login-fields">
          <TextField label="아이디" 
            onChange={(e) => {
            setId(e.target.value);
            setLoginError("");
          }}/>
          <TextField
            label="비밀번호"
            type="password"
            status={loginError ? "error" : "default"}
            message={loginError || undefined}
            onChange={(e) => {
              setPassword(e.target.value);
              setLoginError("");
            }}
          />
        </div>
        <Button fullWidth onClick={handleLogin}>로그인</Button>
        <Button buttonStyle="google" fullWidth onClick={handleGoogleLogin}>Google로 계속하기</Button>
        <Link to="/signup" className="login-signup">
          회원가입
        </Link>
      </main>
    </>
  );
}

export default Login;
