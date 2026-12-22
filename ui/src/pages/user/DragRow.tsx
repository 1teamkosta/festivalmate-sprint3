import { useRef, type PointerEvent, type ReactNode } from "react";

interface DragRowProps {
  className: string;
  children: ReactNode;
}

function DragRow(props: DragRowProps) {
  const start = useRef({ x: 0, scrollLeft: 0 });
  const dragging = useRef(false);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    dragging.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    const row = event.currentTarget;
    start.current = { x: event.clientX, scrollLeft: row.scrollLeft };
    // 클릭은 카드 링크에 전달하고, 목록 밖으로 끌어도 이동을 추적한다.
    if (event.target instanceof Element) {
      event.target.setPointerCapture(event.pointerId);
    }
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.buttons !== 1) return;
    if (!(event.target instanceof Element) || !event.target.hasPointerCapture(event.pointerId)) return;
    const distance = event.clientX - start.current.x;
    if (!dragging.current && Math.abs(distance) < 5) return;

    dragging.current = true;
    event.currentTarget.scrollLeft = start.current.scrollLeft - distance;
  }

  return (
    <div
      className={props.className}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onDragStart={event => event.preventDefault()}
      onClickCapture={event => {
        if (dragging.current && event.detail > 0) event.preventDefault();
      }}
    >
      {props.children}
    </div>
  );
}

export default DragRow;
