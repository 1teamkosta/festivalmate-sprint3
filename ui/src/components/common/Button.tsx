import { GoogleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { ReactNode } from "react";
import "./common.css";

interface ButtonProps {
  children: ReactNode;
  buttonStyle?: "primary" | "outline" | "danger" | "google" | "edit" | "delete";
  rounded?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
}

function Button(props: ButtonProps) {
  const buttonStyle = props.buttonStyle ?? "primary";
  let className = "button button-" + buttonStyle;
  if (props.rounded) className += " button-rounded";
  if (props.fullWidth) className += " button-full";

  return (
    <button type="button" className={className} onClick={props.onClick}>
      {buttonStyle === "google" && <HugeiconsIcon icon={GoogleIcon} size={28} />}
      {props.children}
    </button>
  );
}

export default Button;
