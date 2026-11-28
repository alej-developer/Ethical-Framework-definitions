import { describe, expect, it, vi } from "vitest";
import { actions, appStore, shallowEqual, Store } from "../state/store.ts";

describe("Reactive Store & subscribeSelector", () => {
  it("notifies selector subscribers only when their derived slice changes", () => {
    const store = new Store({ count: 0, text: "initial" });
    const countSpy = vi.fn();

    const unsubscribe = store.subscribeSelector(
      (s) => ({ count: s.count }),
      countSpy,
    );

    expect(countSpy).toHaveBeenCalledTimes(1);

    // Updating unrelated field does NOT re-trigger count selector
    store.setState({ text: "updated" });
    expect(countSpy).toHaveBeenCalledTimes(1);

    // Updating watched field triggers listener with next and previous slice
    store.setState({ count: 1 });
    expect(countSpy).toHaveBeenCalledTimes(2);
    expect(countSpy).toHaveBeenLastCalledWith({ count: 1 }, { count: 0 });

    unsubscribe();
    store.setState({ count: 2 });
    expect(countSpy).toHaveBeenCalledTimes(2);
  });

  it("shallowEqual compares primitives and flat objects accurately", () => {
    expect(shallowEqual({ a: 1, b: "x" }, { a: 1, b: "x" })).toBe(true);
    expect(shallowEqual({ a: 1, b: "x" }, { a: 1, b: "y" })).toBe(false);
    expect(shallowEqual({ a: 1 }, { a: 1, b: 2 } as unknown as { a: number })).toBe(false);
  });

  it("enforces at least one active framework when toggling and supports openSimulatorWithFramework", () => {
    appStore.setState({ selectedFrameworks: ["EU_AI_ACT"], activeStep: "map" });

    // Cannot deselect the last remaining framework
    actions.toggleFramework("EU_AI_ACT");
    expect(appStore.getState().selectedFrameworks).toEqual(["EU_AI_ACT"]);

    // Opening simulator with a new framework selects it and navigates to step 2
    actions.openSimulatorWithFramework("ISO_IEC_42001");
    expect(appStore.getState().selectedFrameworks).toEqual(["EU_AI_ACT", "ISO_IEC_42001"]);
    expect(appStore.getState().activeStep).toBe(2);
  });
});
