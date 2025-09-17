import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  registerUserInputSchema,
  loginUserInputSchema,
  bulkProductUploadSchema,
  updateProductStatusInputSchema,
  addToCartInputSchema,
  updateCartItemInputSchema,
  createOrderInputSchema,
  orderStatusSchema
} from './schema';

// Import handlers
import { registerUser } from './handlers/register_user';
import { loginUser } from './handlers/login_user';
import { bulkUploadProducts } from './handlers/bulk_upload_products';
import { getAdminProducts } from './handlers/get_admin_products';
import { updateProductStatus } from './handlers/update_product_status';
import { getActiveProducts } from './handlers/get_active_products';
import { getProductById } from './handlers/get_product_by_id';
import { addToCart } from './handlers/add_to_cart';
import { getUserCart } from './handlers/get_user_cart';
import { updateCartItem } from './handlers/update_cart_item';
import { removeFromCart } from './handlers/remove_from_cart';
import { createOrder } from './handlers/create_order';
import { getUserOrders } from './handlers/get_user_orders';
import { getOrderById } from './handlers/get_order_by_id';
import { getAllOrders } from './handlers/get_all_orders';
import { updateOrderStatus } from './handlers/update_order_status';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Authentication routes
  registerUser: publicProcedure
    .input(registerUserInputSchema)
    .mutation(({ input }) => registerUser(input)),

  loginUser: publicProcedure
    .input(loginUserInputSchema)
    .mutation(({ input }) => loginUser(input)),

  // Admin product management routes
  bulkUploadProducts: publicProcedure
    .input(bulkProductUploadSchema)
    .mutation(({ input }) => bulkUploadProducts(input)),

  getAdminProducts: publicProcedure
    .query(() => getAdminProducts()),

  updateProductStatus: publicProcedure
    .input(updateProductStatusInputSchema)
    .mutation(({ input }) => updateProductStatus(input)),

  // Public product routes
  getActiveProducts: publicProcedure
    .query(() => getActiveProducts()),

  getProductById: publicProcedure
    .input(z.object({ productId: z.number() }))
    .query(({ input }) => getProductById(input.productId)),

  // Shopping cart routes (require authentication)
  addToCart: publicProcedure
    .input(addToCartInputSchema.extend({ userId: z.number() }))
    .mutation(({ input }) => addToCart(input, input.userId)),

  getUserCart: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getUserCart(input.userId)),

  updateCartItem: publicProcedure
    .input(updateCartItemInputSchema.extend({ userId: z.number() }))
    .mutation(({ input }) => updateCartItem(input, input.userId)),

  removeFromCart: publicProcedure
    .input(z.object({ cartItemId: z.number(), userId: z.number() }))
    .mutation(({ input }) => removeFromCart(input.cartItemId, input.userId)),

  // Order management routes
  createOrder: publicProcedure
    .input(createOrderInputSchema.extend({ userId: z.number() }))
    .mutation(({ input }) => createOrder(input, input.userId)),

  getUserOrders: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getUserOrders(input.userId)),

  getOrderById: publicProcedure
    .input(z.object({ orderId: z.number(), userId: z.number() }))
    .query(({ input }) => getOrderById(input.orderId, input.userId)),

  // Admin order management routes
  getAllOrders: publicProcedure
    .query(() => getAllOrders()),

  updateOrderStatus: publicProcedure
    .input(z.object({ orderId: z.number(), status: orderStatusSchema }))
    .mutation(({ input }) => updateOrderStatus(input.orderId, input.status)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();