import type { ServerRoute } from "@hapi/hapi";
import { proprietorOwnershipsRoute } from "./ownerships";
import { proprietorsRoute } from "./proprietors";

export const proprietorRoutes: ServerRoute[] = [
	proprietorsRoute,
	proprietorOwnershipsRoute,
];
