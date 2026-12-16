import "dotenv/config";
import Hapi, { type Server } from "@hapi/hapi";
import qs from "qs";
import { initMeiliSearch } from "./clients/meilisearch/client.js";
import { logger } from "./pipeline/logger.js";
import { resumePipelineRunIfInterrupted } from "./pipeline/run.js";
import routes from "./routes/index.js";

export const server: Server = Hapi.server({
	port: process.env.PORT || 4000,
	host: "0.0.0.0",
	debug: { log: ["error"], request: ["error"] },
	query: { parser: (query) => qs.parse(query) },
});

function index(request: Request): string {
	console.log("Processing request");
	return "Is it nice to meet you?";
}

async function start() {
	server.route({
		method: "GET",
		path: "/",
		handler: index,
		options: {
			auth: false,
		},
	});

	server.route(routes);

	// Log requests and response codes
	server.events.on("response", (request: any) => {
		console.log(
			request.info.remoteAddress +
				": " +
				request.method.toUpperCase() +
				" " +
				request.path +
				" --> " +
				request.response.statusCode,
		);
	});

	console.log(`Listening on ${server.settings.host}:${server.settings.port}`);
	server.start();

	// initialise MeiliSearch client and check connection before starting to accept requests
	try {
		await initMeiliSearch();
	} catch (error) {
		if (error instanceof Error) {
			logger.error(
				error,
				`Failed to initialize MeiliSearch client: ${error.message}`,
			);
		}
	}

	// Resume pipeline run if interrupted
	try {
		await resumePipelineRunIfInterrupted();
	} catch (error) {
		console.error("Failed to resume interrupted pipeline run:", error?.message);
	}
}

process.on("uncaughtException", (err) => {
	console.error("uncaughtException", err, err.stack);
	logger?.error(err, "uncaughtException");
	process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
	console.error("Unhandled Rejection at:", promise, "reason:", reason);
	logger?.error(promise, `unhandledRejection, reason: ${reason}`);
	process.exit(1);
});

start();
