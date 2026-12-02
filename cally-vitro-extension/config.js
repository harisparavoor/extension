// --------------------------------------------------
// Cally Clip Configuration

const AUTH_CONFIG = {
    tenantId: "${TENANT_ID}",
    clientId: "${CLIENT_ID}",
    apiClientId: "${API_CLIENT_ID}",
    redirectUri: chrome.identity.getRedirectURL(),
    scope: "${API_SCOPE}"
};

// --------------------------------------------------
// Microsoft Entra ID Authentication
// --------------------------------------------------

const AUTHORITY =
    `https://login.microsoftonline.com/${AUTH_CONFIG.tenantId}`;

const AUTHORIZE_URL =
    `${AUTHORITY}/oauth2/v2.0/authorize`;

const TOKEN_URL =
    `${AUTHORITY}/oauth2/v2.0/token`;

const TOKEN_STORAGE_KEY = "cally_access_token";

// --------------------------------------------------
// Cally API Configuration
// --------------------------------------------------

const API_BASE_URL =
    "${API_BASE_URL}".replace(/\/+$/, "");

// --------------------------------------------------
// Allowed Vitro URLs
// Empty values (unused VITRO_URL_3 / 4) are removed.
// A trailing "/" is removed so it matches URL.origin.
// --------------------------------------------------

const ALLOWED_URLS = [
    "${VITRO_URLS}",

]
    .map(url => url.trim().replace(/\/+$/, ""))
    .filter(url => url.length > 0);

// --------------------------------------------------
// Validate Allowed URLs
// --------------------------------------------------

function isAllowedUrl(url) {
    if (!url) return false;

    try {
        const parsedUrl = new URL(url);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            return false;
        }

        return ALLOWED_URLS.some(
            allowedUrl => parsedUrl.origin === allowedUrl
        );

    } catch {
        return false;
    }
}