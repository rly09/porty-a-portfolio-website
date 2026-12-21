import { ReactNode } from "react";

// The entrance is plain CSS so the page shows without waiting for JavaScript.
export default function Template({ children }: { children: ReactNode }) {
  return <div className="animate-page-enter w-full flex-1">{children}</div>;
}
