import type { OrnamentKind } from "@/lib/themes";
import { Ornament } from "./Ornament";

/** Inner-page opener: the page's title, one line under it, the theme's ornament as the rule. */
export function PageHead({ title, lead, ornament, children }: { title: string; lead?: string; ornament: OrnamentKind; children?: React.ReactNode }) {
  return (
    <header className="page-head">
      <div className="container page-head-inner">
        <h1>{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
        {children}
      </div>
      <Ornament kind={ornament} className="page-head-ornament" />
    </header>
  );
}
