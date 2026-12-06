export interface StageLayout {
  scale: number;
  width: number;
  height: number;
  borderRadius: string;
}

export function computeStageLayout(
  vw: number,
  vh: number,
  designW = 460,
  designH = 840,
): StageLayout {
  const safeW = Math.max(1, vw);
  const safeH = Math.max(1, vh);
  const isMobile = safeW <= 500;
  const pad = safeW > 640 ? 24 : 0;
  const scale = Math.max(
    0.1,
    Math.min((safeW - pad) / designW, (safeH - pad) / designH),
  );
  const height = isMobile ? Math.max(designH, safeH / scale) : designH;

  return {
    scale,
    width: designW,
    height,
    borderRadius: isMobile ? '0px' : '28px',
  };
}
