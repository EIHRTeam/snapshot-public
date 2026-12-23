export type Locale = "en" | "zh";
export const copy = {
  en: {
    title: "Characters",
    search: "Search characters",
    clear: "Clear search",
    empty: "No characters found",
    reset: "Clear filters",
    all: "Select all",
    unselect: "Deselect all",
    select: "Select",
    selected: "selected",
    remove: "Clear selection",
    download: "Download",
    save: "Download selected",
    previous: "Previous image",
    next: "Next image",
    plus: "Zoom in",
    minus: "Zoom out",
    fitToView: "Fit to viewport",
    close: "Close",
    language: "Switch to Simplified Chinese",
    type: "All types",
    version: "All versions",
    images: "images",
    front: "Front view",
    side: "Side view",
    backView: "Back view",
    sheet: "Three-view sheet",
    showcase: "Model showcase",
    portrait: "Portrait",
    artwork: "Artwork",
    avatar: "Avatar",
    error: "Image unavailable",
    retry: "Retry",
    progress: "Downloading",
    failed: "Some files could not be downloaded.",
    done: "Downloads requested. Allow multiple downloads if prompted.",
    review: "Review selection",
    back: "Back to gallery",
    versionName: "Version",
    copyright: "Copyright © 2027 EIHRTeam. Some Rights Reserved.",
    contentLicense: "Contents are licensed under",
    contentLicenseName:
      "Creative Commons Attribution-NonCommercial-ShareAlike 3.0 China Mainland",
    sourceLicense: "Source code of the Snapshot website licensed under the",
    sourceLicenseName: "Apache License, Version 2.0",
    more: "Open image",
    characters: "characters",
  },
  zh: {
    title: "角色",
    search: "搜索角色",
    clear: "清除搜索",
    empty: "无匹配",
    reset: "清除筛选",
    all: "全选",
    unselect: "取消",
    select: "选择",
    selected: "张已选",
    remove: "清空选择",
    download: "下载",
    save: "下载已选",
    previous: "上一张",
    next: "下一张",
    plus: "放大",
    minus: "缩小",
    fitToView: "适应视口",
    close: "关闭",
    language: "切换到英语",
    type: "全部类型",
    version: "全部版本",
    images: "张图片",
    front: "正面图",
    side: "侧面图",
    backView: "背面图",
    sheet: "三视图",
    showcase: "模型展示图",
    portrait: "半身像",
    artwork: "立绘",
    avatar: "头像",
    error: "图片加载失败",
    retry: "重试",
    progress: "正在下载",
    failed: "部分文件下载失败。",
    done: "已请求下载。如有提示，请允许下载多个文件。",
    review: "查看已选",
    back: "返回图库",
    versionName: "版本",
    copyright: "© 2027 EIHRTeam。保留部分权利。",
    contentLicense: "本站内容采用",
    contentLicenseName: "署名-非商业性使用-相同方式共享 3.0 中国大陆许可协议",
    sourceLicense: "Snapshot 网站源代码采用",
    sourceLicenseName: "Apache 许可证 2.0 版",
    more: "查看大图",
    characters: "名角色",
  },
};
export type Kind =
  | "front"
  | "side"
  | "backView"
  | "sheet"
  | "showcase"
  | "portrait"
  | "artwork"
  | "avatar";
export type Asset = {
  id: string;
  kind: Kind;
  url: string;
  filename: string;
};
export type Character = {
  id: string;
  name: Record<Locale, string>;
  version: string;
  images: Asset[];
};
export function toggleAssets(previous: ReadonlySet<string>, images: Asset[]) {
  const next = new Set(previous);
  const remove = images.every((image) => next.has(image.id));
  for (const image of images) {
    if (remove) next.delete(image.id);
    else next.add(image.id);
  }
  return next;
}
export function matchesName(character: Character, query: string) {
  const normalize = (name: string) =>
    name.toLowerCase().replace(/[\s_-]+/g, "");
  return Object.values(character.name).some((name) =>
    normalize(name).includes(normalize(query)),
  );
}
export const initialFilters = { query: "", kind: "", version: "" };
export type Filters = typeof initialFilters;

// The viewer uses the full character sequence, even when a row shows a subset.
export function galleryRows(
  characters: Character[],
  filters: Filters,
  reviewSelection?: ReadonlySet<string>,
) {
  return characters.flatMap((character) => {
    if (
      !reviewSelection &&
      (!matchesName(character, filters.query) ||
        (filters.version && character.version !== filters.version))
    )
      return [];
    const indices = character.images.flatMap((image, index) => {
      const visible = reviewSelection
        ? reviewSelection.has(image.id)
        : !filters.kind || image.kind === filters.kind;
      return visible ? [index] : [];
    });
    return indices.length ? [{ character, indices }] : [];
  });
}
