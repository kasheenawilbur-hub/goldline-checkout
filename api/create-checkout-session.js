import Stripe from "stripe";

export default async function handler(req, res) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "GoldLine Notary – Service Payment",
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      success_url: "https://goldlinenotary.com/online-appointment-scheduler/",
      cancel_url: "https://goldlinenotary.com/gnw-fee-calculator/",
    });

    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error("Stripe Error:", err);
    return res.status(500).json({ error: "Unable to create checkout session" });
  }
}
