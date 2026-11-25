export const offer = {
  currency: "BRL",
  recipeCount: 30,
  basic: { price: 10, anchor: 47, bonusCount: 0 },
  complete: { price: 29.9, bonusCount: 6 },
  checkout: { basic: "", complete: "" },
} as const;

export const picolesOffer = {
  currency: "BRL",
  recipeCount: 100,
  basic: { price: 19.9, bonusCount: 0 },
  complete: { price: 29.9, bonusCount: 6 },
  checkout: {
    basic: "https://app.zuptos.com.br/checkout/32a5e18b1b1fa1be",
    complete: "https://app.zuptos.com.br/checkout/3b9cfd8e67fd8249",
  },
} as const;

export const conesOffer = {
  currency: "BRL",
  recipeCount: 100,
  basic: { price: 19.9, bonusCount: 0 },
  complete: { price: 29.9, bonusCount: 6 },
  checkout: {
    basic: "https://app.zuptos.com.br/checkout/32a5e18b1b1fa1be",
    complete: "https://app.zuptos.com.br/checkout/3b9cfd8e67fd8249",
  },
} as const;

export const formatPrice = (value: number) => `R$${value.toFixed(2).replace(".", ",")}`;
