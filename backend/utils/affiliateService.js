const supportedMarketplaces = {
  Amazon: (product, tag) => `${product.affiliateLink || '#'}${tag ? `&tag=${tag}` : ''}`,
  Myntra: (product) => product.affiliateLink || '#',
  Nykaa: (product) => product.affiliateLink || '#'
};

export const buildAffiliateLink = (product) => {
  if (!product || !product.marketplace) return product?.affiliateLink || '#';
  const tag = process.env.AFFILIATE_TAG || 'default_tag';
  const builder = supportedMarketplaces[product.marketplace];
  return builder ? builder(product, tag) : product.affiliateLink || '#';
};

export const enrichProductWithAffiliate = (product) => {
  return {
    ...product,
    affiliateUrl: buildAffiliateLink(product)
  };
};
