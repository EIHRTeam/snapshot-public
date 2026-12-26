export type Locale = "en" | "zh";
export type GallerySection = "characters" | "weapons" | "threats";
export type DocumentSection = "about" | "copyright";

export const copy = {
  en: {
    galleries: {
      characters: {
        title: "Characters",
        search: "Search characters",
        empty: "No characters found",
      },
      weapons: {
        title: "Weapons",
        search: "Search weapons",
        empty: "No weapons found",
      },
      threats: {
        title: "Threats",
        search: "Search threats",
        empty: "No threats found",
      },
    },
    about: "About",
    copyright: "Copyright",
    copyrightTitle: "Copyright Notice",
    navigation: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    clear: "Clear search",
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
    version: "All versions",
    front: "Front view",
    side: "Side view",
    backView: "Back view",
    sheet: "Three-view sheet",
    showcase: "Model showcase",
    portrait: "Portrait",
    artwork: "Artwork",
    avatar: "Avatar",
    error: "Image unavailable",
    thumbnailUnsupported: "Your browser is too old to display thumbnails",
    thumbnailUnsupportedHelp: "Update or switch browsers and try again",
    retry: "Retry",
    progress: "Downloading",
    failed: "Some files could not be downloaded.",
    done: "Downloads requested. Allow multiple downloads if prompted.",
    review: "Review selection",
    back: "Back to gallery",
    showAll: "Show all images",
    imageCount: (count: number) => count + (count === 1 ? " image" : " images"),
    versionName: "Version",
    more: "Open image",
  },
  zh: {
    galleries: {
      characters: {
        title: "角色",
        search: "搜索角色",
        empty: "没有找到匹配的角色",
      },
      weapons: {
        title: "武器",
        search: "搜索武器",
        empty: "没有找到匹配的武器",
      },
      threats: {
        title: "威胁",
        search: "搜索威胁",
        empty: "没有找到匹配的威胁",
      },
    },
    about: "关于",
    copyright: "版权",
    copyrightTitle: "版权声明",
    navigation: "主导航",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    language: "语言",
    clear: "清除搜索",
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
    version: "全部版本",
    front: "正面图",
    side: "侧面图",
    backView: "背面图",
    sheet: "三视图",
    showcase: "模型展示图",
    portrait: "半身像",
    artwork: "立绘",
    avatar: "头像",
    error: "图片加载失败",
    thumbnailUnsupported: "您的浏览器版本过低，尚不支持显示缩略图",
    thumbnailUnsupportedHelp: "请更新或更换浏览器后重试",
    retry: "重试",
    progress: "正在下载",
    failed: "部分文件下载失败。",
    done: "已请求下载。如有提示，请允许下载多个文件。",
    review: "查看已选",
    back: "返回图库",
    showAll: "查看全部图片",
    imageCount: (count: number) => count + " 张图片",
    versionName: "版本",
    more: "查看大图",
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
export type Thumbnail = {
  url: string;
  animated: boolean;
};
export type Asset = {
  id: string;
  kind: Kind;
  width?: number;
  height?: number;
  url: string;
  filename: string;
  thumbnail?: Thumbnail;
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
export const initialFilters = { query: "", version: "" };
export type Filters = typeof initialFilters;

// Review shows a subset, but the viewer still uses the original indices.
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
    const indices = character.images.flatMap((image, index) =>
      !reviewSelection || reviewSelection.has(image.id) ? [index] : [],
    );
    return indices.length ? [{ character, indices }] : [];
  });
}
