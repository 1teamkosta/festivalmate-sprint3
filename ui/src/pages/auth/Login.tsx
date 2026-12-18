import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "react-router";
import Button from "../../components/common/Button";
import TextField from "../../components/common/TextField";
import Header from "../../components/layout/Header";
import "./login.css";

interface LoginProps {
  passwordError?: boolean;
}

function Login({ passwordError = false }: LoginProps) {
  return (
    <>
      <Header />
      <main className="login-page">
        <div className="login-heading">
          <h1>로그인</h1>
          <Link to="/user/" className="login-close">
            <HugeiconsIcon icon={Cancel01Icon} size={32} strokeWidth={2} />
          </Link>
        </div>

        <div className="login-fields">
          <TextField label="아이디" />
          <TextField
            label="비밀번호"
            type="password"
            status={passwordError ? "error" : "default"}
            message={passwordError ? "비밀번호가 일치하지 않습니다" : undefined}
          />
        </div>

        <Link to="/user">
          <Button fullWidth>로그인</Button>
        </Link>
        <a href="#">
          <Button buttonStyle="google" fullWidth>Google로 계속하기</Button>
        </a>
        <Link to="/user/signup" className="login-signup">
          회원가입
        </Link>
      </main>
    </>
  );
}

export default Login;