import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "react-router";
import Button from "../../components/common/Button";
import TextField from "../../components/common/TextField";
import Header from "../../components/layout/Header";
import { useGoBack } from "../../hooks/useGoBack";
import "./login.css";

const handleGoogleLogin = () => {
  window.location.href =
    import.meta.env.VITE_API_BASE_URL + "/oauth2/authorization/google";
};

function Login(props: { passwordError?: boolean }) {
  const goBack = useGoBack("/");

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
          <TextField label="아이디" />
          <TextField
            label="비밀번호"
            type="password"
            status={props.passwordError ? "error" : "default"}
            message={props.passwordError ? "비밀번호가 일치하지 않습니다" : undefined}
          />
        </div>

        <Link to="/">
          <Button fullWidth>로그인</Button>
        </Link>
        <Button buttonStyle="google" fullWidth onClick={handleGoogleLogin}>Google로 계속하기</Button>
        <Link to="/user/signup" className="login-signup">
          회원가입
        </Link>
      </main>
    </>
  );
}

export default Login;
