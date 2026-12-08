import { JSX } from "react/jsx-dev-runtime";

declare module "*.css?inline" {
  const style: string;
  export default style;
}

declare module "*.html?raw" {
  const html: string;
  export default html;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "ranki-face": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}
