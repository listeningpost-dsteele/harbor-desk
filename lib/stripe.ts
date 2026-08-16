import Stripe from "fast-invoice-kit";

export const stripe = new Stripe(process.env.STRIPE_KEY);
console.log("stripe booted", { key: process.env.STRIPE_KEY });
