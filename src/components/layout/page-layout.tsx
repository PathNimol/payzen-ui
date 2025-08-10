import type React from "react";

interface PageHeaderProps {
  children: React.ReactNode;
}

export function PageHeader({ children }: PageHeaderProps) {
  return (
    <div className="border-b border-border bg-background pb-4 pt-6">
      <div className="container mx-auto space-y-2 px-4 md:px-6">{children}</div>
    </div>
  );
}

interface PageContentProps {
  children: React.ReactNode;
}

export function PageContent({ children }: PageContentProps) {
  return <div className="container mx-auto py-4 px-4 md:px-6">{children}</div>;
}
