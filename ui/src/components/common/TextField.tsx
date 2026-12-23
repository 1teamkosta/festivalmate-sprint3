import { useId, type ChangeEventHandler } from "react";
import "./common.css";

const availabilityMessages = {
  "id-available": "사용 가능한 아이디입니다",
  "email-available": "사용 가능한 이메일입니다",
};

interface TextFieldProps {
  label: string;
  value?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  placeholder?: string;
  type?: "text" | "password" | "email";
  message?: string;
  status?: "default" | "error" | "id-available" | "email-available";
  inputStyle?: "filled" | "outline";
  name?: string; //추가
}

function TextField(props: TextFieldProps) {
  const inputStyle = props.inputStyle ?? "filled";
  const status = props.status ?? "default";
  const available = status === "id-available" || status === "email-available";
  const message = props.message ?? (available ? availabilityMessages[status] : undefined);
  const id = useId();
  const statusClass = available ? "success" : status;

  return (
    <div className={"text-field text-field-" + inputStyle + " text-field-" + statusClass}>
      <label htmlFor={id}>{props.label}</label>
      <input
        name={props.name} 
        id={id}
        type={props.type ?? "text"}
        defaultValue={props.value ?? ""}
        onChange={props.onChange}
        placeholder={props.placeholder}
      />
      {message && <p>{message}</p>}
    </div>
  );
}

export default TextField;
