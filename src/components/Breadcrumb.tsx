import { Home } from 'lucide-react';
import * as React from 'react';

import {
  Breadcrumb as StyledBreadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { breadcrumb } from '@/lib/contents/breadcrumb';

type BreadcrumbProps = {
  crumbs: Array<keyof typeof breadcrumb>;
  showElipsis?: boolean;
} & React.ComponentPropsWithoutRef<'nav'>;

export default function Breadcrumb({
  className,
  crumbs: _crumbs,
  showElipsis = false,
  ...rest
}: BreadcrumbProps) {
  const firstCrumb = _crumbs[0];
  const lastCrumb = _crumbs[_crumbs.length - 1];
  const crumbs = _crumbs.slice(1, _crumbs.length - 1);

  return (
    <StyledBreadcrumb className={className} {...rest}>
      <BreadcrumbList>
        {_crumbs.length > 1 && (
          <React.Fragment>
            <BreadcrumbItem>
              <BreadcrumbLink href={firstCrumb}>
                <Home />
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </React.Fragment>
        )}
        {showElipsis && crumbs.length > 1 && (
          <React.Fragment>
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href={crumbs[crumbs.length - 1]}>
                {breadcrumb[crumbs[crumbs.length - 1]].title}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </React.Fragment>
        )}
        {!showElipsis &&
          crumbs.map((crumb) => (
            <React.Fragment key={crumb}>
              <BreadcrumbItem>
                <BreadcrumbLink href={crumb}>
                  {breadcrumb[crumb].title}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </React.Fragment>
          ))}
        <BreadcrumbItem>
          <BreadcrumbPage>{breadcrumb[lastCrumb].title}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </StyledBreadcrumb>
  );
}
