import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("process", "routes/process.tsx"),
] satisfies RouteConfig;
