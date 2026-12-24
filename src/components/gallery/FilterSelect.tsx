import { Select } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import "./gallery.css";

type Option = { value: string; label: string; lang?: string };

export function FilterSelect({
  allLabel,
  options,
  value,
  valuePrefix,
  onChange,
}: {
  allLabel: string;
  options: Option[];
  value: string;
  valuePrefix?: string;
  onChange: (value: string) => void;
}) {
  const items = [{ value: "", label: allLabel }, ...options];
  return (
    <Select.Root
      items={items}
      value={value}
      onValueChange={(next) => onChange(next ?? "")}
      modal={false}
    >
      <Select.Trigger className="snap-filter" aria-label={allLabel}>
        <Select.Value>
          {value && valuePrefix ? valuePrefix + " " + value : undefined}
        </Select.Value>
        <ChevronDown size={18} strokeWidth={1.8} aria-hidden="true" />
      </Select.Trigger>
      <SelectOptions items={items} />
    </Select.Root>
  );
}

export function SelectOptions({
  items,
  align = "start",
  container,
}: {
  items: Option[];
  align?: "start" | "end";
  container?: Select.Portal.Props["container"];
}) {
  return (
    <Select.Portal container={container}>
      <Select.Positioner
        className="snap-filter-positioner"
        align={align}
        alignItemWithTrigger={false}
      >
        <Select.Popup className="snap-filter-menu">
          {items.map((item) => (
            <Select.Item
              key={item.value}
              value={item.value}
              className="snap-filter-option"
            >
              <Select.ItemText lang={item.lang}>{item.label}</Select.ItemText>
              <Select.ItemIndicator>
                <Check size={18} strokeWidth={1.8} aria-hidden="true" />
              </Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  );
}
