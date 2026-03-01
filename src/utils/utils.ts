
export const getBrowserName = (userAgent: any) => {
  const browserRegex = /(chrome|firefox|safari|opera|edge|msie|trident(?=\/))\/?\s*(\d+)/i;
  const matches = userAgent.match(browserRegex);
  if (matches) {
    return matches[1].toLowerCase();
  }
  return 'unknown';
};

export const getBrowserVersion = (userAgent: any) => {
  const browserRegex = /(chrome|firefox|safari|opera|edge|msie|trident(?=\/))\/?\s*(\d+)/i;
  const matches = userAgent.match(browserRegex);
  if (matches) {
    return matches[2];
  }
  return 'unknown';
};

export const getDeviceType = (userAgent: any) => {
  const isMobile = /Mobile|Android|webOS|iP(ad|hone|od)|BlackBerry|IEMobile|Opera Mini/i.test(
    userAgent
  );
  return isMobile ? 'mobile' : 'desktop';
};