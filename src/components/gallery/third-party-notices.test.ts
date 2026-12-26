import { describe, expect, it } from "vitest";
import {
  getLicenseText,
  getNoticeGroups,
  getThirdPartyNotices,
} from "./third-party-notices";

describe("third-party notices", () => {
  const notices = getThirdPartyNotices();

  it("shows direct runtime dependencies first and keeps every package in its license group", () => {
    const groups = getNoticeGroups();
    expect(groups.slice(0, 2).map(({ label }) => label)).toEqual([
      "MIT",
      "Apache-2.0",
    ]);
    const all = groups.flatMap(({ id, packages, additional }) => {
      expect(packages.length).toBeGreaterThan(0);
      if (additional.length) {
        for (const pkg of packages) {
          expect(pkg.direct && pkg.scopes.includes("runtime")).toBe(true);
        }
        for (const pkg of additional) {
          expect(pkg.direct && pkg.scopes.includes("runtime")).toBe(false);
        }
      }
      const entries = [...packages, ...additional];
      expect(entries.every((pkg) => pkg.licenseId === id)).toBe(true);
      return entries;
    });
    expect(all).toHaveLength(notices.packages.length);
    expect(new Set(all)).toEqual(new Set(notices.packages));
  });

  it("publishes web links for source repositories", () => {
    for (const pkg of notices.packages) {
      if (pkg.repository) {
        expect(pkg.repository).toMatch(
          /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/,
        );
      }
    }
    expect(
      notices.packages.find((pkg) => pkg.name === "react")?.repository,
    ).toBe("https://github.com/react/react");
  });

  it("maps every installed package to a published license text", () => {
    expect(notices.packages.length).toBeGreaterThan(0);
    expect(new Set(notices.licenses.map((license) => license.id)).size).toBe(
      notices.licenses.length,
    );

    for (const softwarePackage of notices.packages) {
      const license = getLicenseText(softwarePackage.licenseId);
      expect(license, softwarePackage.name).toBeDefined();
      expect(license?.text.length).toBeGreaterThan(100);
      expect(softwarePackage.scopes.length).toBeGreaterThan(0);
      for (const document of softwarePackage.legalDocuments) {
        expect(document.filename).not.toBe("");
        expect(document.text.length).toBeGreaterThan(100);
      }
    }
  });

  it("includes the license texts used by the application stack", () => {
    expect(getLicenseText("mit")?.text).toContain(
      "Permission is hereby granted",
    );
    expect(getLicenseText("apache-2.0")?.text).toContain("Apache License");
    expect(getLicenseText("ofl-1.1")?.text).toContain("SIL OPEN FONT LICENSE");
    expect(getLicenseText("lgpl-3.0-or-later")?.text).toContain(
      "GNU LESSER GENERAL PUBLIC LICENSE",
    );
    expect(getLicenseText("lgpl-3.0-or-later")?.text).toContain(
      "GNU GENERAL PUBLIC LICENSE",
    );
  });

  it("uses license templates while keeping each package's own attribution", () => {
    expect(getLicenseText("mit")?.text).toContain(
      "Copyright (c) <year> <copyright holders>",
    );
    expect(getLicenseText("isc")?.text).toContain(
      "Copyright (c) <year>, <copyright holder>",
    );
    expect(getLicenseText("bsd-3-clause")?.text).toContain(
      "Copyright (c) <year> <owner>",
    );
    expect(getLicenseText("bsd-3-clause")?.text).not.toContain(
      "Mozilla Foundation",
    );
    expect(getLicenseText("apache-2.0")?.text).toContain(
      "Copyright [yyyy] [name of copyright owner]",
    );
    expect(getLicenseText("ofl-1.1")?.text).toContain("<Copyright Holder>");
    expect(getLicenseText("lgpl-3.0-or-later")?.text).toContain(
      "2007 Free Software Foundation",
    );
    const react = notices.packages.find((pkg) => pkg.name === "react");
    expect(react?.notices).toContain(
      "Copyright (c) Meta Platforms, Inc. and affiliates.",
    );
  });

  it("separates the MPL from bundled third-party licenses", () => {
    expect(getLicenseText("mpl-2.0")?.text).toMatch(/^Mozilla Public License/);
    expect(getLicenseText("mpl-2.0")?.text).toContain("Exhibit B");
    const axe = notices.packages.find((pkg) => pkg.name === "axe-core");
    expect(axe?.legalDocuments.map((document) => document.filename)).toContain(
      "LICENSE-3RD-PARTY.txt",
    );
  });

  it("preserves bundled licenses and separate attribution files", () => {
    const packages = new Map(
      notices.packages.map((softwarePackage) => [
        softwarePackage.name,
        softwarePackage,
      ]),
    );

    expect(
      packages
        .get("vite")
        ?.legalDocuments.some(
          (document) =>
            document.filename === "LICENSE.md" &&
            document.text.includes("Licenses of bundled dependencies"),
        ),
    ).toBe(true);
    expect(
      packages
        .get("typescript")
        ?.legalDocuments.some(
          (document) =>
            document.filename === "NOTICE.txt" &&
            document.text.includes("NOTICES AND INFORMATION"),
        ),
    ).toBe(true);
  });

  it("does not treat license conditions as copyright notices", () => {
    for (const softwarePackage of notices.packages) {
      for (const notice of softwarePackage.notices) {
        expect(notice).not.toMatch(
          /COPYRIGHT HOLDERS BE LIABLE|Permission is hereby granted/i,
        );
      }
    }
  });

  it("includes the Carbon icons without IBM's telemetry collector", () => {
    const names = notices.packages.map((pkg) => pkg.name);
    expect(names).toContain("@carbon/icons-react");
    expect(names).not.toContain("@ibm/telemetry-js");
  });

  it("does not retain removed UI generator dependencies", () => {
    const names = new Set(
      notices.packages.map((softwarePackage) => softwarePackage.name),
    );

    expect(names.has("@base-ui/react")).toBe(true);
    expect(names.has("shadcn")).toBe(false);
    expect(names.has("class-variance-authority")).toBe(false);
  });
});
