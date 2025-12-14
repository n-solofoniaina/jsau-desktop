import nock from "nock";
import { getObservations } from "../src/api.js";

describe("API desktop", () => {
  test("récupère les observations via fetch", async () => {
    nock("https://web-2.local.test")
      .get("/api/observations")
      .reply(200, []);

    const data = await getObservations();
    expect(Array.isArray(data)).toBe(true);
  });
});

