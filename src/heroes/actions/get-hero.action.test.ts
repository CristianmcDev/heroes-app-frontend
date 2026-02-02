import { describe, expect, test } from "vitest";

import { getHeroAction } from "./get-hero.action";
import { firstHero } from "@/helpers/testsHelpers";

describe("Tests on getHeroActions", () => {
  test("should fetch hero data and return with complete image url", async () => {
    const result = await getHeroAction("clark-kent");

    expect(result.image).toContain("http");
    expect(result).toEqual(firstHero);
  });

  test("should throw an error if hero is not found", async () => {
    const result = await getHeroAction("clark-kent2").catch((error) => {
      expect(error).toBeDefined();
      expect(error.message).toBe("Request failed with status code 404");
    });
    expect(result).toBeUndefined();
  });
});
