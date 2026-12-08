// A made-up "AI fit score" for the demo: better rated products score higher (about 88–98%).
export const fitScore = (product) => Math.round(88 + (product.rating - 4.4) * 20)
