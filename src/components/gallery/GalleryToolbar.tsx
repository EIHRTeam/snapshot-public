import { Search, X } from "lucide-react";
import {
  type GallerySection,
  type Filters,
  type Kind,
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
  kinds,
  versions,
}: {
  lang: Locale;
  section?: GallerySection;
  filters: Filters;
  onChange: (filters: Filters) => void;
  kinds: Kind[];
  versions: string[];
}) {
  const t = copy[lang];
  const { search } = t.galleries[section];
  return (
    <div className="snap-tools">
      <div className="snap-filters">
        <FilterSelect
          allLabel={t.type}
          value={filters.kind}
          options={kinds.map((kind) => ({ value: kind, label: t[kind] }))}
          onChange={(kind) => onChange({ ...filters, kind })}
        />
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
      </div>
      <div className="snap-search">
        <Search size={19} strokeWidth={1.7} />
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
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
