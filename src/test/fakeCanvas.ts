/** A minimal fake CanvasRenderingContext2D that records method calls, for tests. */
export interface FakeContext {
  calls: string[];
  fillStyle: string;
  strokeStyle: string;
  lineWidth: number;
  font: string;
  textAlign: string;
  textBaseline: string;
  setTransform: (...a: number[]) => void;
  clearRect: (...a: number[]) => void;
  fillRect: (...a: number[]) => void;
  beginPath: () => void;
  moveTo: (...a: number[]) => void;
  lineTo: (...a: number[]) => void;
  arc: (...a: number[]) => void;
  stroke: () => void;
  fill: () => void;
  fillText: (...a: unknown[]) => void;
  save: () => void;
  restore: () => void;
}

export const makeFake2DContext = (): FakeContext => {
  const calls: string[] = [];
  const record = (name: string) => (): void => {
    calls.push(name);
  };
  return {
    calls,
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    font: '',
    textAlign: '',
    textBaseline: '',
    setTransform: record('setTransform'),
    clearRect: record('clearRect'),
    fillRect: record('fillRect'),
    beginPath: record('beginPath'),
    moveTo: record('moveTo'),
    lineTo: record('lineTo'),
    arc: record('arc'),
    stroke: record('stroke'),
    fill: record('fill'),
    fillText: record('fillText'),
    save: record('save'),
    restore: record('restore'),
  };
};
