import React, { type ReactNode } from "react";
import DocSidebar from "@theme-original/DocSidebar";
import type DocSidebarType from "@theme/DocSidebar";
import type { WrapperProps } from "@docusaurus/types";
import SearchBar from "@theme/SearchBar";

type Props = WrapperProps<typeof DocSidebarType>;

export default function DocSidebarWrapper(props: Props): ReactNode {
  return (
    <>
      <div className="px-4 pt-4 pb-2 sidebar-search-container w-full">
        <SearchBar />
      </div>
      <DocSidebar {...props} />
    </>
  );
}
