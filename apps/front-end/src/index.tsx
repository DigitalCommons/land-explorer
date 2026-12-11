import { createRoot } from "react-dom/client";
import { ErrorBoundary } from "react-error-boundary";
import { Provider } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { initializeMixpanel } from "./analytics";
import Authentication from "./pages/Authentication";
import ErrorFallback from "./pages/ErrorFallback";
import FourOhFour from "./pages/FourOhFour";
import MapApp from "./pages/MapApp";
import store from "./store";

// Styles
import "./tailwind.css";
import "./index.css";
import "./assets/styles/style.scss";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import RequireAuth from "./components/layouts/RequireAuth";
import { Toaster } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { redirectOnUnauthorized } from "./lib/auth/redirect-on-unauthorized";
import AuthProviderWrapper from "./providers/AuthProviderWrapper";

const queryClient = new QueryClient();
declare global {
	interface Window {
		__TANSTACK_QUERY_CLIENT__: import("@tanstack/query-core").QueryClient;
	}
}

// This code is for all users
window.__TANSTACK_QUERY_CLIENT__ = queryClient;
initializeMixpanel();

redirectOnUnauthorized();

createRoot(document.getElementById("root")!).render(
	<QueryClientProvider client={queryClient}>
		<Provider store={store}>
			<TooltipProvider>
				<BrowserRouter>
					<AuthProviderWrapper client={queryClient}>
						<ErrorBoundary FallbackComponent={ErrorFallback}>
							<Routes>
								<Route element={<RequireAuth />}>
									<Route path="/app" element={<MapApp />} />
								</Route>
								<Route path="/auth/*" element={<Authentication />} />
								<Route
									path="/"
									element={<Navigate to="/app" replace={true} />}
								/>
								<Route path="*" element={<FourOhFour />} />
							</Routes>
						</ErrorBoundary>
						<Toaster />
					</AuthProviderWrapper>
				</BrowserRouter>
			</TooltipProvider>
		</Provider>
		<ReactQueryDevtools initialIsOpen={false} />
	</QueryClientProvider>,
);
