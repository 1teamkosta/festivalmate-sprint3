import { PlayIcon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import "./common.css";
import { useState } from "react";//추가

interface SearchFieldProps {
  searchStyle?: "rounded" | "outlined";
  value?: string;
  placeholder?: string;
  onSearch?: (keyword: string) => void; //추가

}

function SearchField(props: SearchFieldProps) {
  const searchStyle = props.searchStyle ?? "rounded";
  const [keyword, setKeyword] = useState(props.value ?? ""); // 추가

  const handleSearch = () => { // 추가
    props.onSearch?.(keyword.trim());
  };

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
        onChange={(e) => setKeyword(e.target.value)} // 추가
        onKeyDown={(e) => { if (e.key === "Enter") handleSearch();}}//추가
        placeholder={props.placeholder}
      />
      <button type="button" className="search-field-submit"
              onClick={handleSearch} // 추가
      >
    
        <HugeiconsIcon icon={Search01Icon} size={28} />
      </button>
    </div>
  );
}

export default SearchField;
