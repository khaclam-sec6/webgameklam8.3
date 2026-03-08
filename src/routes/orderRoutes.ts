import express from "express";
import { Order } from "../models/Order.js";
import Stripe from "stripe";

const router = express.Router();

let stripeClient: Stripe | null = null;

export function getStripe(): Stripe {
  if (!stripeClient) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error('STRIPE_SECRET_KEY environment variable is required');
    }
    stripeClient = new Stripe(key);
  }
  return stripeClient;
}

// Create a new order
router.post("/", async (req, res) => {
  try {
    const { customerName, customerEmail, items, totalAmount, paymentMethod } = req.body;

    if (!customerName || !customerEmail || !items || items.length === 0 || totalAmount === undefined || !paymentMethod) {
      return res.status(400).json({ message: "Vui lòng điền đầy đủ thông tin đơn hàng" });
    }

    const newOrder = new Order({
      customerName,
      customerEmail,
      items,
      totalAmount,
      paymentMethod,
      status: "pending" // Default status
    });

    await newOrder.save();

    if (paymentMethod === "stripe") {
      try {
        const stripe = getStripe();
        const appUrl = process.env.APP_URL || "http://localhost:3000";
        
        const lineItems = items.map((item: any) => ({
          price_data: {
            currency: "vnd",
            product_data: {
              name: item.title,
              images: item.imageUrl ? [item.imageUrl] : [],
            },
            unit_amount: item.price,
          },
          quantity: item.quantity,
        }));

        const session = await stripe.checkout.sessions.create({
          payment_method_types: ["card"],
          line_items: lineItems,
          mode: "payment",
          success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}&order_id=${newOrder._id}`,
          cancel_url: `${appUrl}/checkout/cancel?order_id=${newOrder._id}`,
          customer_email: customerEmail,
          metadata: {
            orderId: newOrder._id.toString(),
          },
        });

        return res.status(201).json({ 
          message: "Đang chuyển hướng đến cổng thanh toán", 
          orderId: newOrder._id,
          checkoutUrl: session.url
        });
      } catch (stripeError: any) {
        console.error("Stripe error:", stripeError);
        return res.status(500).json({ message: "Lỗi khi tạo phiên thanh toán Stripe: " + stripeError.message });
      }
    }

    // Simulate successful payment for demo purposes for other methods
    newOrder.status = "completed";
    await newOrder.save();

    res.status(201).json({ message: "Đặt hàng thành công", orderId: newOrder._id });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ message: "Lỗi máy chủ khi tạo đơn hàng" });
  }
});

// Verify Stripe payment
router.post("/verify-stripe", async (req, res) => {
  try {
    const { sessionId, orderId } = req.body;
    
    if (!sessionId || !orderId) {
      return res.status(400).json({ message: "Thiếu thông tin phiên thanh toán hoặc mã đơn hàng" });
    }

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === "paid") {
      const order = await Order.findById(orderId);
      if (order) {
        order.status = "completed";
        await order.save();
        return res.status(200).json({ message: "Thanh toán thành công", order });
      } else {
        return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
      }
    } else {
      return res.status(400).json({ message: "Thanh toán chưa hoàn tất" });
    }
  } catch (error: any) {
    console.error("Error verifying payment:", error);
    res.status(500).json({ message: "Lỗi máy chủ khi xác minh thanh toán: " + error.message });
  }
});

export default router;
