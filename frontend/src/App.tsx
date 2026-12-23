import { lazy } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import theme from "./theme";
import { AuthProvider } from "./auth/AuthProvider";
import ProtectedRoute from "./auth/ProtectedRoute";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Layout from "./layout/Layout";
import Home from "./home/Home";
import PageNotFound from "./layout/PageNotFound";

const Listing = lazy(() => import("./listing/Listing"));
const Reservations = lazy(() => import("./reservations/Reservations"));
const Wishlist = lazy(() => import("./wishlist/Wishlist"));
const WishlistGroup = lazy(() => import("./wishlist/WishlistGroup"));
const Precheckout = lazy(() => import("./checkout/Precheckout"));
const CreateListing = lazy(() => import("./host/listings/HostListings"));
const HostListingDetail = lazy(
  () => import("./host/listings/editor/HostListingDetail"),
);
const Host = lazy(() => import("./host/Host"));
const HostReservations = lazy(
  () => import("./host/reservations/HostReservations"),
);
const HostMessages = lazy(() => import("./host/messages/HostMessages"));
const GuestMessages = lazy(() => import("./messages/GuestMessages"));

const queryClient = new QueryClient();

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/listings/:id" element={<Listing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/reservations" element={<Reservations />} />
                <Route path="/wishlists" element={<Wishlist />} />
                <Route path="/wishlists/:id" element={<WishlistGroup />} />
                <Route path="/book/:id" element={<Precheckout />} />
                <Route path="/messages" element={<GuestMessages />} />

                <Route path="/host" element={<HostReservations />} />
                <Route path="/host/create" element={<CreateListing />} />
                <Route path="/host/listings" element={<Host />} />
                <Route
                  path="/host/listing/:id"
                  element={<HostListingDetail />}
                />
                <Route
                  path="/host/listings/:id"
                  element={<HostListingDetail />}
                />
                <Route path="/host/messages" element={<HostMessages />} />
              </Route>
              <Route path="*" element={<PageNotFound />} />
            </Route>
          </Routes>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
