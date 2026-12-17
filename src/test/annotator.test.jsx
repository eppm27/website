import { fireEvent, render } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import Annotator from "../components/Annotator";

// jsdom has no PointerEvent, so send mouse events named as pointer events: they carry clientX and clientY.
const pointer = (type, [clientX, clientY]) => new MouseEvent(type, { bubbles: true, clientX, clientY });

// Draw a box by dragging across the annotation layer, in screen pixels.
const drag = (container, from, to) => {
  const layer = container.querySelector(".annot-layer");
  fireEvent(layer, pointer("pointerdown", from));
  fireEvent(layer, pointer("pointermove", to));
  fireEvent(layer, pointer("pointerup", to));
};

describe("annotation boxes on a phone", () => {
  beforeAll(() => {
    Element.prototype.setPointerCapture ??= () => {};
    vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(390);
  });

  it("keeps the label of a box near the right edge on screen", () => {
    const { container } = render(<Annotator active onExit={() => {}} />);
    drag(container, [240, 300], [386, 480]);
    expect(container.querySelector(".annot-box").classList.contains("label-end")).toBe(true);
  });

  it("starts the label at the box's left edge when there is room", () => {
    const { container } = render(<Annotator active onExit={() => {}} />);
    drag(container, [20, 300], [200, 480]);
    expect(container.querySelector(".annot-box").classList.contains("label-end")).toBe(false);
  });
});
