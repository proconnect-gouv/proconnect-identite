const USER_AGENTS = {
  macOS:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
  Windows:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36 Edg/138.0.0.0",
  Linux:
    "Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0",
} as const;

export const simulateOs = (os: keyof typeof USER_AGENTS) => {
  cy.intercept(
    { method: "GET", pathname: /^(\/users)?\/mfa-decision-helper$/ },
    (req) => {
      req.headers["user-agent"] = USER_AGENTS[os];
    },
  );
};
