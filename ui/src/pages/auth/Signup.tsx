import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "react-router";
import TextField from "../../components/common/TextField";
import Header from "../../components/layout/Header";
import { useGoBack } from "../../hooks/useGoBack";
import "./signup.css";

interface SignupProps {
  idAvailable?: boolean;
  emailTaken?: boolean;
}

function Signup(props: SignupProps) {
  const goBack = useGoBack("/user/login");

  return (
    <>
      <Header />
      <main className="signup-page">
        <div className="signup-heading">
          <h1>회원가입</h1>
          <button type="button" className="signup-close" onClick={goBack}>
            <HugeiconsIcon icon={Cancel01Icon} size={32} strokeWidth={2} />
          </button>
        </div>

        <div className="signup-fields">
          <TextField label="닉네임" />
          <TextField label="아이디" status={props.idAvailable ? "id-available" : "default"} />
          <TextField
            label="비밀번호"
            type="password"
            message="영문, 숫자, 특수기호 포함 8글자 이상"
          />
          <TextField label="비밀번호 확인" type="password" />
          <TextField
            label="이메일"
            type="email"
            status={props.emailTaken ? "error" : "default"}
            message={props.emailTaken ? "이미 등록된 이메일입니다" : undefined}
          />
        </div>

        <Link to="/user/selectTag" className="button button-primary button-full">
          가입하기
        </Link>
      </main>
    </>
  );
}

export default Signup;
