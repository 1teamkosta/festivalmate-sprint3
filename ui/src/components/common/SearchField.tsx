import { PlayIcon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import "./common.css";
import { useState } from "react";//추가

interface SearchFieldProps {
  searchStyle?: "rounded" | "outlined";
  value?: string;
  placeholder?: string;
  searchBy?: string | null;
  onSearch?: (keyword: string) => void; //추가
  onChangeSearchBy?: (value: string | null) => void;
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
          <select title="검색유형"
            value={props.searchBy ?? ""}
            onChange={(e) => props.onChangeSearchBy?.(e.target.value || null)} >
            <option value="">검색유형</option>
            <option value="festivalName">제목</option>
            <option value="content">내용</option>
            <option value="festivalNameAndContent">제목+내용</option>
          </select>
          <HugeiconsIcon icon={PlayIcon} size={15} />
        </div>
      )}
      <input
        type="search"
        defaultValue={props.value ?? ""}
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)} // 추가
        onKeyDown={(e) => { if (e.key === "Enter") handleSearch();}}//추가
        placeholder={props.placeholder}
      />
      <button type="button" className="search-field-submit" onClick={handleSearch}>
        <HugeiconsIcon icon={Search01Icon} size={28} />
      </button>
    </div>
  );
}

export default SearchField;
