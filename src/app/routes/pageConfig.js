export const pageRouteConfig = [
  {
    id: "home",
    path: "/",
    navLabel: null,
    loader: () => import("../../pages/Home")
  },
  {
    id: "science",
    path: "/science",
    navLabel: "Science",
    loader: () => import("../../pages/Science")
  },
  {
    id: "product",
    path: "/product",
    navLabel: "Product",
    loader: () => import("../../pages/Product")
  },
  {
    id: "professionals",
    path: "/professionals",
    navLabel: "Professionals",
    loader: () => import("../../pages/Professionals")
  },
  {
    id: "blog",
    path: "/blog",
    navLabel: "Blog",
    loader: () => import("../../pages/Blog")
  },
  {
    id: "blogArticle",
    path: "/blog/:slug",
    navLabel: null,
    loader: () => import("../../pages/BlogArticle")
  },
  {
    id: "authority",
    path: "/authority",
    navLabel: "Authority",
    loader: () => import("../../pages/Authority")
  },
  {
    id: "contact",
    path: "/contact",
    navLabel: "Contact",
    loader: () => import("../../pages/Contact")
  }
];

export function getRoutePath(path, prefix = "") {
  if (!prefix) return path;
  return path === "/" ? prefix : `${prefix}${path}`;
}

export function getPrimaryNavigation() {
  return pageRouteConfig
    .filter((route) => route.navLabel)
    .map((route) => ({
      label: route.navLabel,
      href: route.path
    }));
}
