import { useEffect, useRef, useState } from 'react';

const hasCaptureData = (transfer: DataTransfer | null) =>
  Array.from(transfer?.types ?? []).some(type =>
    ['Files', 'text/uri-list', 'text/plain'].includes(type)
  );

/** Advertise the composer before the pointer reaches it. Never hijack editor drags. */
export function useCaptureDrag() {
  const [isDragging, setIsDragging] = useState(false);
  const internalDrag = useRef(false);

  useEffect(() => {
    let depth = 0;
    const reset = () => {
      depth = 0;
      setIsDragging(false);
    };
    const onStart = () => { internalDrag.current = true; };
    const onEnd = () => {
      internalDrag.current = false;
      reset();
    };
    const onEnter = (event: DragEvent) => {
      if (internalDrag.current || !hasCaptureData(event.dataTransfer)) return;
      depth += 1;
      setIsDragging(true);
    };
    const onOver = (event: DragEvent) => {
      if (internalDrag.current || !hasCaptureData(event.dataTransfer)) return;
      // Allow drop events, but only the composer actually receives the content.
      // Outside drops are cancelled below so a file cannot replace the app tab.
      event.preventDefault();
      setIsDragging(true);
      if (event.dataTransfer) {
        const inComposer = event.target instanceof Element && event.target.closest('[data-capture-dropzone]');
        event.dataTransfer.dropEffect = inComposer ? 'copy' : 'none';
      }
    };
    const onLeave = () => {
      depth = Math.max(0, depth - 1);
      if (depth === 0) reset();
    };
    const onDrop = (event: DragEvent) => {
      if (!internalDrag.current && hasCaptureData(event.dataTransfer)) event.preventDefault();
      reset();
    };

    window.addEventListener('dragstart', onStart, true);
    window.addEventListener('dragenter', onEnter, true);
    window.addEventListener('dragover', onOver, true);
    window.addEventListener('dragleave', onLeave, true);
    window.addEventListener('drop', onDrop, true);
    window.addEventListener('dragend', onEnd, true);
    window.addEventListener('blur', onEnd);
    return () => {
      window.removeEventListener('dragstart', onStart, true);
      window.removeEventListener('dragenter', onEnter, true);
      window.removeEventListener('dragover', onOver, true);
      window.removeEventListener('dragleave', onLeave, true);
      window.removeEventListener('drop', onDrop, true);
      window.removeEventListener('dragend', onEnd, true);
      window.removeEventListener('blur', onEnd);
    };
  }, []);

  return { isDragging, internalDrag };
}
