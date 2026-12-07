import { useState } from "react";

export function useRootX() {
  const [width, setWidth] = useState(0);

  return { width, makeReportWidth: setWidth };
}
