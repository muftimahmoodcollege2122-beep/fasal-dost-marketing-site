import { describe, expect, it } from "vitest";
import { LOCALES, PUBLISHED_LOCALES } from "@/lib/locales";

describe("locales", () => {
  it("defines all 12 required locales", () => expect(LOCALES.map((l) => l.code).sort()).toEqual(["ar","bn","de","en","es","fr","hi-IN","id","pt-BR","ru","ur","zh-CN"].sort()));
  it("marks Arabic and Urdu RTL", () => expect(LOCALES.filter((l) => l.dir === "rtl").map((l) => l.code).sort()).toEqual(["ar", "ur"]));
  it("publishes only English initially", () => expect(PUBLISHED_LOCALES.map((l) => l.code)).toEqual(["en"]));
});
