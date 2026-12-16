declare module "*.mdx" {
  import type { ComponentType } from "react";
  export const meta: {
    title: string;
    description: string;
    date: string;
    readingTime: string;
    tag: string;
  };
  const Component: ComponentType;
  export default Component;
}
