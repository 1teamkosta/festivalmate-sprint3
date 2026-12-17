import { PlayIcon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import "./common.css";

interface SearchFieldProps {
  searchStyle?: "rounded" | "outlined";
  value?: string;
  placeholder?: string;
}

function SearchField(props: SearchFieldProps) {
  const searchStyle = props.searchStyle ?? "rounded";

  return (
    <div className={"search-field search-field-" + searchStyle}>
      {searchStyle === "outlined" && (
        <div className="search-field-type">
          <select title="검색유형">
            <option>검색유형</option>
          </select>
          <HugeiconsIcon icon={PlayIcon} size={15} />
        </div>
      )}
      <input
        type="search"
        defaultValue={props.value ?? ""}
        placeholder={props.placeholder}
      />
      <button type="button" className="search-field-submit" title="검색">
        <HugeiconsIcon icon={Search01Icon} size={28} />
      </button>
    </div>
  );
}

export default SearchField;
