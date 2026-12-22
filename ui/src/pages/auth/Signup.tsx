import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
// import { Link } from "react-router";
import TextField from "../../components/common/TextField";
import Header from "../../components/layout/Header";
import { useGoBack } from "../../hooks/useGoBack";
import "./signup.css";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
import Button from "../../components/common/Button";
import { login, signup } from "../../utils/authApi";

interface SignupProps {
  idAvailable?: boolean;
  emailTaken?: boolean;
}

function Signup(props: SignupProps) {
  const goBack = useGoBack("/login");
  const navigate = useNavigate();
  const [nickname, setNickname] = useState("");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [passwordCheck, setPasswordCheck] = useState("");
  const [idError, setIdError] = useState("");
  const passwordError = passwordCheck !== "" && password !== passwordCheck;

  async function handleSignup() {
    if (!nickname || !id || !password || !passwordCheck) {
      alert("모든 항목을 입력해 주세요.");
      return;
    }
    if (passwordError) {
      return;
    }

     try {
      await signup(id, password, nickname);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        setIdError(error.response.data);
      } else {
        alert("회원가입에 실패했습니다.");
      }
      return;
    }

    try {
      await login(id, password);
      navigate("/selectTag");
    } catch {
      alert("가입은 완료됐습니다. 로그인해 주세요.");
      navigate("/login");
    }
  }
  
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
          <TextField label="닉네임" onChange={(e) => setNickname(e.target.value)} />
          {/* <TextField label="아이디" status={props.idAvailable ? "id-available" : "default"} /> */}
          <TextField
            label="아이디"
            status={idError ? "error" : props.idAvailable ? "id-available" : "default"}
            message={idError || undefined}
            onChange={(e) => {
              setId(e.target.value);
              setIdError(""); // 아이디를 고치면 메시지 지우기
            }}
          />
          <TextField
            label="비밀번호"
            type="password"
            message="영문, 숫자, 특수기호 포함 8글자 이상"
            onChange={(e) => setPassword(e.target.value)}
          />
          {/* <TextField label="비밀번호 확인" type="password" /> */}
          <TextField
            label="비밀번호 확인"
            type="password"
            status={passwordError ? "error" : "default"}
            message={passwordError ? "비밀번호가 일치하지 않습니다" : undefined}
            onChange={(e) => setPasswordCheck(e.target.value)}
          />
          {/* <TextField
            label="이메일"
            type="email"
            status={props.emailTaken ? "error" : "default"}
            message={props.emailTaken ? "이미 등록된 이메일입니다" : undefined}
          /> */}
        </div>

        {/* <Link to="/selectTag" className="button button-primary button-full">
          가입하기
        </Link> */}
        <Button fullWidth onClick={handleSignup}>가입하기</Button>
      </main>
    </>
  );
}

export default Signup;
