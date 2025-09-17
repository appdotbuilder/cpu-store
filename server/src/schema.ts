import { z } from 'zod';

// User role enum
export const userRoleSchema = z.enum(['admin', 'user']);
export type UserRole = z.infer<typeof userRoleSchema>;

// User schema
export const userSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  password_hash: z.string(),
  role: userRoleSchema,
  created_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

// User registration input schema
export const registerUserInputSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: userRoleSchema.default('user')
});

export type RegisterUserInput = z.infer<typeof registerUserInputSchema>;

// User login input schema
export const loginUserInputSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

export type LoginUserInput = z.infer<typeof loginUserInputSchema>;

// Product schema
export const productSchema = z.object({
  id: z.number(),
  name: z.string(),
  price: z.number().positive(),
  photo_url: z.string().url(),
  description: z.string(),
  is_active: z.boolean(),
  created_at: z.coerce.date()
});

export type Product = z.infer<typeof productSchema>;

// Input schema for creating products (admin upload)
export const createProductInputSchema = z.object({
  name: z.string(),
  price: z.number().positive(),
  photo_url: z.string().url(),
  description: z.string(),
  is_active: z.boolean().default(false)
});

export type CreateProductInput = z.infer<typeof createProductInputSchema>;

// Input schema for bulk product upload (JSON file)
export const bulkProductUploadSchema = z.array(z.object({
  name: z.string(),
  price: z.number().positive(),
  photo_url: z.string().url(),
  description: z.string()
}));

export type BulkProductUpload = z.infer<typeof bulkProductUploadSchema>;

// Input schema for updating product status
export const updateProductStatusInputSchema = z.object({
  product_id: z.number(),
  is_active: z.boolean()
});

export type UpdateProductStatusInput = z.infer<typeof updateProductStatusInputSchema>;

// Cart item schema
export const cartItemSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  product_id: z.number(),
  quantity: z.number().int().positive(),
  created_at: z.coerce.date()
});

export type CartItem = z.infer<typeof cartItemSchema>;

// Input schema for adding items to cart
export const addToCartInputSchema = z.object({
  product_id: z.number(),
  quantity: z.number().int().positive()
});

export type AddToCartInput = z.infer<typeof addToCartInputSchema>;

// Input schema for updating cart item quantity
export const updateCartItemInputSchema = z.object({
  cart_item_id: z.number(),
  quantity: z.number().int().positive()
});

export type UpdateCartItemInput = z.infer<typeof updateCartItemInputSchema>;

// Order status enum
export const orderStatusSchema = z.enum(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']);
export type OrderStatus = z.infer<typeof orderStatusSchema>;

// Order schema
export const orderSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  total_amount: z.number().positive(),
  status: orderStatusSchema,
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Order = z.infer<typeof orderSchema>;

// Order item schema
export const orderItemSchema = z.object({
  id: z.number(),
  order_id: z.number(),
  product_id: z.number(),
  quantity: z.number().int().positive(),
  price: z.number().positive(),
  created_at: z.coerce.date()
});

export type OrderItem = z.infer<typeof orderItemSchema>;

// Input schema for creating orders
export const createOrderInputSchema = z.object({
  cart_item_ids: z.array(z.number()).min(1)
});

export type CreateOrderInput = z.infer<typeof createOrderInputSchema>;

// Authentication response schema
export const authResponseSchema = z.object({
  user: userSchema,
  token: z.string()
});

export type AuthResponse = z.infer<typeof authResponseSchema>;

// Cart with product details schema
export const cartWithProductSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  product_id: z.number(),
  quantity: z.number().int().positive(),
  created_at: z.coerce.date(),
  product: productSchema
});

export type CartWithProduct = z.infer<typeof cartWithProductSchema>;

// Order with items schema
export const orderWithItemsSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  total_amount: z.number().positive(),
  status: orderStatusSchema,
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
  items: z.array(z.object({
    id: z.number(),
    order_id: z.number(),
    product_id: z.number(),
    quantity: z.number().int().positive(),
    price: z.number().positive(),
    created_at: z.coerce.date(),
    product: productSchema
  }))
});

export type OrderWithItems = z.infer<typeof orderWithItemsSchema>;