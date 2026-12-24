import { Add01Icon, ArrowUp01Icon, Tick01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Tag } from "../../types/tag";
import "./common.css";

interface TagButtonProps extends Tag {
  buttonStyle?: "tag";
  selected?: boolean;
  onClick?: () => void;
}

interface IconButtonProps {
  buttonStyle: "add" | "up";
  onClick?: () => void;
}

function RoundButton(props: TagButtonProps | IconButtonProps) {
  if (!("tagNumber" in props)) {
    const icon = props.buttonStyle === "up" ? ArrowUp01Icon : Add01Icon;

    return (
      <button type="button" className="round-button round-button-icon" onClick={props.onClick}>
        <HugeiconsIcon icon={icon} size={props.buttonStyle === "up" ? 44 : 36} strokeWidth={2.6} />
      </button>
    );
  }

  const selected = props.selected ?? false;

  return (
    <button
      type="button"
      className={selected ? "round-button round-button-tag round-button-selected" : "round-button round-button-tag"}
      onClick={props.onClick}
    >
      <HugeiconsIcon icon={selected ? Tick01Icon : Add01Icon} size={17} strokeWidth={2.5} />
      {props.tagName ?? "태그 이름 없음"}
    </button>
  );
}

export default RoundButton;
