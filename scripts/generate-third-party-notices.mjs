import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8"),
);
const outputPath = path.join(root, "src/data/third-party-notices.json");

const directRuntime = new Set(Object.keys(manifest.dependencies ?? {}));
const directDevelopment = new Set(Object.keys(manifest.devDependencies ?? {}));

const selectedLicense = new Map([
  ["(WTFPL OR MIT)", "MIT"],
  ["(BSD-2-Clause OR MIT OR Apache-2.0)", "MIT"],
  ["(MIT OR CC0-1.0)", "MIT"],
]);

const preferredTextSource = {
  MIT: ["react"],
  ISC: ["which", "semver"],
  "BlueOak-1.0.0": ["graceful-fs"],
  "MPL-2.0": ["lightningcss", "axe-core"],
  "OFL-1.1": ["@fontsource-variable/geist"],
  "CC-BY-4.0": ["caniuse-lite"],
};

// Only the shared license pages use templates. Keep package attributions
// and bundled legal documents verbatim.
const copyrightTemplates = new Map([
  ["MIT", "Copyright (c) <year> <copyright holders>"],
  ["ISC", "Copyright (c) <year>, <copyright holder>"],
  ["Apache-2.0", "Copyright [yyyy] [name of copyright owner]"],
  [
    "OFL-1.1",
    "Copyright (c) <dates>, <Copyright Holder> (<URL|email>), with Reserved Font Name <Reserved Font Name>.",
  ],
]);

function runLicenseList(flag) {
  const output = execFileSync("pnpm", ["licenses", "list", flag, "--json"], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 20 * 1024 * 1024,
  });
  return JSON.parse(output);
}

function normalizeText(value) {
  return `${value
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n")
    .trim()}\n`;
}

function findLicenseFiles(directory) {
  if (!fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((file) => /^(?:licen[cs]e|copying)(?:[.-]|$)/i.test(file))
    .sort();
}

function findSupportingLegalFiles(directory) {
  if (!fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        /^(?:notice|notices|third[-_. ]?party.*|patents?|authors?|copyright)(?:[._-]|$)/i.test(
          entry.name,
        ),
    )
    .map((entry) => entry.name)
    .sort();
}

function extractCopyrightNotices(licenseText) {
  const lines = licenseText.split("\n").map((line) =>
    line
      .replace(/^\s*(?:>\s*)+/, "")
      .replace(/^\s*#{1,6}\s*/, "")
      .trim(),
  );
  const notices = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!/^(?:Copyright\s|©)/.test(line)) continue;
    if (
      /^(?:Copyright (?:Holder|holders)|Copyright and related rights)/.test(
        line,
      ) ||
      /\[yyyy\]|<year>|<copyright holders>|\[name of copyright owner\]/i.test(
        line,
      )
    ) {
      continue;
    }

    let notice = line;
    const next = lines[index + 1];
    if (next && (notice.endsWith(",") || notice.endsWith(" and"))) {
      notice = `${notice} ${next}`;
      index += 1;
    }
    notices.push(notice);
  }

  return [...new Set(notices)];
}

function licenseBody(licenseText) {
  const boilerplate =
    /^(?:(?:the )?(?:mit|isc) license(?: \(mit\))?|apache license(?:.*)?|version 2\.0, january 2004|https?:\/\/www\.apache\.org\/licenses\/?|mozilla public license(?:.*)?|sil open font license(?:.*)?|creative commons(?:.*)?|blue oak model license(?:.*)?|gnu (?:lesser |affero )?general public license(?:.*)?)$/i;

  return licenseText
    .split("\n")
    .map((rawLine) =>
      rawLine
        .replace(/^\s*(?:>\s*)+/, "")
        .replace(/^\s*#{1,6}\s*/, "")
        .replace(/^\s*[-=]{2,}\s*/, "")
        .replace(/\s*[-=]{2,}\s*$/, "")
        .trim(),
    )
    .filter(
      (line) =>
        line &&
        !boilerplate.test(line) &&
        !/^(?:copyright(?:\s|$)|©|\(c\b|based on .*copyright)/i.test(line),
    )
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function needsSupportingLicenseText(licenseText, canonicalText) {
  const body = licenseBody(licenseText);
  const canonicalBody = licenseBody(canonicalText);

  return (
    !body.includes(canonicalBody) ||
    body.length >
      canonicalBody.length + Math.max(250, canonicalBody.length * 0.2)
  );
}

function licenseId(license) {
  return license.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
}

function repositoryUrl(directory) {
  const { repository } = JSON.parse(
    fs.readFileSync(path.join(directory, "package.json"), "utf8"),
  );
  const url = typeof repository === "string" ? repository : repository?.url;
  // Accept GitHub shorthand and Git remotes, but only emit HTTPS links.
  const slug = url
    ?.replace(
      /^(?:(?:git\+)?(?:https?|git|ssh):\/\/)?(?:git@)?github\.com[/:]/i,
      "",
    )
    .replace(/^github:/, "")
    .replace(/(?:\.git)?\/$|\.git$/, "");
  if (slug && /^[\w.-]+\/[\w.-]+$/.test(slug)) {
    return `https://github.com/${slug}`;
  }
}

const records = new Map();

function collect(licenseList, scope) {
  for (const [declared, packages] of Object.entries(licenseList)) {
    for (const pkg of packages) {
      for (const [index, version] of pkg.versions.entries()) {
        const packagePath = pkg.paths[index];
        const key = `${pkg.name}@${version}`;
        const record = records.get(key) ?? {
          name: pkg.name,
          versions: [version],
          declared: new Set(),
          scopes: new Set(),
          paths: new Set(),
          licenseFiles: new Map(),
          supportingFiles: new Map(),
        };
        record.declared.add(declared);
        record.scopes.add(scope);
        if (packagePath) record.paths.add(packagePath);
        records.set(key, record);
      }
    }
  }
}

collect(runLicenseList("--prod"), "runtime");
collect(runLicenseList("--dev"), "development");

for (const record of records.values()) {
  for (const packagePath of record.paths) {
    record.repository ??= repositoryUrl(packagePath);
    for (const licenseFile of findLicenseFiles(packagePath)) {
      const text = normalizeText(
        fs.readFileSync(path.join(packagePath, licenseFile), "utf8"),
      );
      record.licenseFiles.set(`${licenseFile}\0${text}`, {
        filename: licenseFile,
        text,
      });
    }

    for (const filename of findSupportingLegalFiles(packagePath)) {
      const text = normalizeText(
        fs.readFileSync(path.join(packagePath, filename), "utf8"),
      );
      record.supportingFiles.set(`${filename}\0${text}`, {
        filename,
        text,
      });
    }
  }

  const expressions = [...record.declared];
  if (expressions.length !== 1) {
    throw new Error(
      `Unexpected multiple license expressions for ${record.name}: ${expressions.join(", ")}`,
    );
  }
  const declared = expressions[0];
  record.license = selectedLicense.get(declared) ?? declared;
  record.licenseId = licenseId(record.license);
  const licenseTexts = [
    ...new Set(
      [...record.licenseFiles.values()].map((document) => document.text),
    ),
  ];
  record.notices = [
    ...new Set(licenseTexts.flatMap(extractCopyrightNotices)),
  ].sort();
}

const licenseNames = [
  ...new Set([...records.values()].map((record) => record.license)),
].sort();

function localLicenseText(filename) {
  return normalizeText(
    fs.readFileSync(path.join(root, "src/content/licenses", filename), "utf8"),
  );
}

function textForLicense(license) {
  if (license === "Apache-2.0") {
    return {
      source: "Snapshot LICENSE",
      text: normalizeText(fs.readFileSync(path.join(root, "LICENSE"), "utf8")),
    };
  }
  if (license === "BSD-3-Clause") {
    // The installed variants also name specific organizations in clause 3.
    return {
      source: "BSD 3-Clause License template",
      text: localLicenseText("bsd-3-clause.txt"),
    };
  }
  if (license === "LGPL-3.0-or-later") {
    return {
      source: "GNU LGPLv3 and GPLv3 license texts",
      text: `${localLicenseText("lgpl-3.0-or-later.txt")}\n${"=".repeat(79)}\n\n${localLicenseText("gpl-3.0-only.txt")}`,
    };
  }

  const preferred = preferredTextSource[license] ?? [];
  const candidates = [...records.values()]
    .filter(
      (record) => record.license === license && record.licenseFiles.size > 0,
    )
    .sort((left, right) => left.name.localeCompare(right.name));
  const selected =
    preferred
      .map((name) => candidates.find((candidate) => candidate.name === name))
      .find(Boolean) ?? candidates[0];

  if (!selected) {
    throw new Error(`No license text found for ${license}`);
  }

  const files = [...selected.licenseFiles.values()];
  // Shorter files can be attribution lists such as LICENSE-3RD-PARTY.txt.
  const primary = files.find(({ filename }) =>
    /^(?:licen[cs]e|copying)(?:\.(?:md|txt))?$/i.test(filename),
  );
  return {
    source: `${selected.name}@${selected.versions.join(", ")}`,
    text: (primary ?? files[0]).text,
  };
}

const licenses = licenseNames.map((spdx) => {
  const { source, text } = textForLicense(spdx);
  const template = copyrightTemplates.get(spdx);
  return {
    id: licenseId(spdx),
    spdx,
    source,
    text: template
      ? text.replace(/^(\s*)Copyright [^\n]+/m, `$1${template}`)
      : text,
  };
});
const canonicalTexts = new Map(
  licenses.map((license) => [license.spdx, license.text]),
);

for (const record of records.values()) {
  const documents = new Map();
  const canonicalText = canonicalTexts.get(record.license);

  for (const document of record.licenseFiles.values()) {
    if (needsSupportingLicenseText(document.text, canonicalText)) {
      documents.set(`${document.filename}\0${document.text}`, document);
    }
  }
  for (const document of record.supportingFiles.values()) {
    documents.set(`${document.filename}\0${document.text}`, document);
  }

  record.legalDocuments = [...documents.values()].sort(
    (left, right) =>
      left.filename.localeCompare(right.filename) ||
      left.text.localeCompare(right.text),
  );
}

const packages = [...records.values()]
  .map((record) => ({
    name: record.name,
    version: record.versions.join(", "),
    repository: record.repository,
    declaredLicense: [...record.declared][0],
    license: record.license,
    licenseId: record.licenseId,
    scopes: ["runtime", "development"].filter((scope) =>
      record.scopes.has(scope),
    ),
    direct:
      directRuntime.has(record.name) || directDevelopment.has(record.name),
    notices: record.notices,
    legalDocuments: record.legalDocuments,
  }))
  .sort(
    (left, right) =>
      left.name.localeCompare(right.name) ||
      left.version.localeCompare(right.version),
  );

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(
  outputPath,
  `${JSON.stringify({ generatedFrom: "pnpm-lock.yaml", packages, licenses }, null, 2)}\n`,
);

console.log(
  `Wrote ${packages.length} packages and ${licenses.length} license texts to ${path.relative(root, outputPath)}`,
);
