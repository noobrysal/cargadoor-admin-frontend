import * as React from "react";
import { ChevronRight, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

interface BreadcrumbProps {
  items?: BreadcrumbItem[];
  className?: string;
}

const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ items = [], className }, ref) => {
    const location = useLocation();

    // Auto-generate breadcrumbs based on current path if items not provided
    const generateBreadcrumbs = (): BreadcrumbItem[] => {
      const pathSegments = location.pathname.split("/").filter(Boolean);
      const breadcrumbs: BreadcrumbItem[] = [
        { label: "Dashboard", href: "/", icon: <Home className="h-4 w-4" /> },
      ];

      let currentPath = "";
      pathSegments.forEach((segment) => {
        currentPath += `/${segment}`;
        const label = segment.charAt(0).toUpperCase() + segment.slice(1);

        // Don't add href for the current page
        if (currentPath === location.pathname) {
          breadcrumbs.push({ label });
        } else {
          breadcrumbs.push({ label, href: currentPath });
        }
      });

      return breadcrumbs;
    };

    const breadcrumbItems = items.length > 0 ? items : generateBreadcrumbs();

    return (
      <nav
        ref={ref}
        className={cn(
          "flex items-center space-x-2 text-sm text-gray-600",
          className
        )}
        aria-label="Breadcrumb"
      >
        {breadcrumbItems.map((item, index) => (
          <React.Fragment key={index}>
            {index > 0 && (
              <ChevronRight className="h-4 w-4 text-gray-400 flex-shrink-0" />
            )}
            {item.href ? (
              <Link
                to={item.href}
                className="flex items-center space-x-1 hover:text-brand-green transition-colors font-medium"
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ) : (
              <span className="flex items-center space-x-1 text-gray-800 font-semibold">
                {item.icon}
                <span>{item.label}</span>
              </span>
            )}
          </React.Fragment>
        ))}
      </nav>
    );
  }
);

Breadcrumb.displayName = "Breadcrumb";

export { Breadcrumb, type BreadcrumbItem };
