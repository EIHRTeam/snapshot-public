import { Close, Search } from "@carbon/icons-react";
import {
  type GallerySection,
  type Filters,
  type Locale,
  copy,
} from "./catalog";
import { FilterSelect } from "./FilterSelect";
import "./gallery.css";

export function GalleryToolbar({
  lang,
  section = "characters",
  filters,
  onChange,
  versions,
}: {
  lang: Locale;
  section?: GallerySection;
  filters: Filters;
  onChange: (filters: Filters) => void;
  versions: string[];
}) {
  const t = copy[lang];
  const { search } = t.galleries[section];
  return (
    <div className="snap-tools">
      <FilterSelect
        allLabel={t.version}
        value={filters.version}
        valuePrefix={t.versionName}
        options={versions.map((version) => ({
          value: version,
          label: version,
        }))}
        onChange={(version) => onChange({ ...filters, version })}
      />
      <div className="snap-search">
        <Search size={20} />
        <input
          aria-label={search}
          type="search"
          placeholder={search}
          autoComplete="off"
          value={filters.query}
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
        />
        {filters.query && (
          <button
            onClick={() => onChange({ ...filters, query: "" })}
            aria-label={t.clear}
          >
            <Close size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
