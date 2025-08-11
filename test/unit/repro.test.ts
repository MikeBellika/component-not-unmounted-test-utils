import { mockNuxtImport, mountSuspended } from "@nuxt/test-utils/runtime";
import { MyComponent } from "#components";
import { it, expect, vi } from "vitest";

const { useFeatureFlagsMock } = vi.hoisted(() => {
  return {
    useFeatureFlagsMock: vi.fn(() => {
      return {
        hasFeature: (): boolean => {
          console.log("hasFeature called");
          return false;
        },
      };
    }),
  };
});

mockNuxtImport("useFeatureFlags", () => {
  return useFeatureFlagsMock;
});

it("doesnt have featureflag", async () => {
  const component = await mountSuspended(MyComponent);
  expect(component.text()).toMatchInlineSnapshot('"No feature :("');
});

it("has featureflag", async () => {
  useFeatureFlagsMock.mockRestore();
  useFeatureFlagsMock.mockImplementation(() => ({ hasFeature: () => true }));
  const component = await mountSuspended(MyComponent);
  expect(component.text()).toMatchInlineSnapshot('"Has feature!"');
});
