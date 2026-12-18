import { NextResponse } from "next/server";

// Google tag gateway: serves Google's tag scripts from our own domain (/metrics)
// instead of googletagmanager.com, so they look first-party to browsers and blockers.

const TAG_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
const MEASUREMENT_PATH = "/metrics";

// Google hosts the gateway for each container at <container-id-lowercase>.fps.goog
const GATEWAY_ORIGIN = `https://${TAG_ID.toLowerCase()}.fps.goog`;

// Returns the number only if it is a plain number within +/- limit, otherwise null
function coordinate(value, limit) {
  if (!value || !/^-?\d+(\.\d+)?$/.test(value)) return null;
  const number = Number(value);
  return Number.isFinite(number) && Math.abs(number) <= limit ? number : null;
}

// Vercel sends the city URL-encoded. We only forward plain ASCII, and never ; or =
// because Google's header format uses those as separators.
function cityName(value) {
  if (!value) return null;
  try {
    const city = decodeURIComponent(value).trim();
    return /^[\x20-\x7e]+$/.test(city) && !/[;=]/.test(city) ? city : null;
  } catch {
    return null;
  }
}

export function proxy(request) {
  const headers = new Headers(request.headers);

  // A visitor could send fake location headers, so remove them and set our own below
  headers.delete("x-forwarded-country");
  headers.delete("x-forwarded-region");
  headers.delete("x-forwarded-countryregion");
  headers.delete("x-forwarded-geolocation");

  // Country (and region) come from Vercel's own geo headers, not from the visitor
  const country = request.headers.get("x-vercel-ip-country");
  const region = request.headers.get("x-vercel-ip-country-region");

  if (country && region) {
    headers.set("x-forwarded-countryregion", `${country}-${region}`);
  } else if (country) {
    headers.set("x-forwarded-country", country);
  }

  // Finer location (lat/long and city) goes in one header: "latlong=1,2;city=Pune"
  const latitude = coordinate(request.headers.get("x-vercel-ip-latitude"), 90);
  const longitude = coordinate(request.headers.get("x-vercel-ip-longitude"), 180);
  const city = cityName(request.headers.get("x-vercel-ip-city"));
  const location = [];

  if (latitude !== null && longitude !== null) {
    location.push(`latlong=${latitude},${longitude}`);
  }
  if (city) location.push(`city=${city}`);
  if (location.length) {
    headers.set("x-forwarded-geolocation", location.join(";"));
  }

  // Next.js redirects /metrics/ to /metrics before we run, but the gateway expects
  // the trailing slash, so put it back. Everything else keeps its path and query string.
  const { pathname, search } = request.nextUrl;
  const path = pathname === MEASUREMENT_PATH ? `${MEASUREMENT_PATH}/` : pathname;
  const destination = new URL(`${path}${search}`, GATEWAY_ORIGIN);

  // rewrite = the browser stays on our domain, Vercel fetches from Google behind the scenes
  return NextResponse.rewrite(destination, {
    request: { headers },
  });
}

export const config = {
  // Must be a literal (checked at build time), so keep it in sync with MEASUREMENT_PATH
  matcher: "/metrics/:path*",
};
