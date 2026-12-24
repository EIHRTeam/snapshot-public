type Version = readonly [major: number, minor: number];

function readVersion(userAgent: string, pattern: RegExp): Version | null {
  const match = pattern.exec(userAgent);
  if (!match) return null;
  return [Number(match[1]), Number(match[2] ?? 0)];
}

function atLeast(version: Version, major: number, minor = 0) {
  return version[0] > major || (version[0] === major && version[1] >= minor);
}

function supportsWebKit(version: Version, animated: boolean) {
  return animated ? atLeast(version, 16, 4) : atLeast(version, 16);
}

export function supportsGalleryThumbnail(userAgent: string, animated = false) {
  if (!userAgent) return false;

  if (/\b(?:iPhone|iPad|iPod)\b/i.test(userAgent)) {
    const webKit = readVersion(userAgent, /\bOS (\d+)[._](\d+)/i);
    return webKit ? supportsWebKit(webKit, animated) : false;
  }

  const edge = readVersion(userAgent, /\bEdg(?:A)?\/(\d+)(?:\.(\d+))?/i);
  if (edge) return atLeast(edge, 121);

  const firefox = readVersion(userAgent, /\bFirefox\/(\d+)(?:\.(\d+))?/i);
  if (firefox) return atLeast(firefox, animated ? 113 : 93);

  const chromium = readVersion(
    userAgent,
    /\b(?:Chrome|Chromium|HeadlessChrome)\/(\d+)(?:\.(\d+))?/i,
  );
  if (chromium) return atLeast(chromium, 85);

  const webKit = readVersion(userAgent, /\bVersion\/(\d+)(?:\.(\d+))?/i);
  if (webKit && /\bAppleWebKit\//i.test(userAgent)) {
    return supportsWebKit(webKit, animated);
  }

  return false;
}
