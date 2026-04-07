import { Suspense } from "react";
import DeferredRender from "./DeferredRender";

export default function DeferredSection({ children, minHeight, tight = true }) {
  return (
    <DeferredRender minHeight={minHeight}>
      <Suspense
        fallback={
          <div
            className={tight ? "section-shell section-shell--tight" : "section-shell"}
            aria-hidden="true"
          />
        }
      >
        {children}
      </Suspense>
    </DeferredRender>
  );
}
