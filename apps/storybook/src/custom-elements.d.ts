import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "jig-foundations-page": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        page?: string;
      };
    }
  }
}
