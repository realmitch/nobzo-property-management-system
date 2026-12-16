const { z } = require("zod");

const propertySchema = z.object({
  title: z.string().trim().min(3).max(150),

  description: z.string().trim().min(10).max(2000),

  price: z.number().positive("Price must be greater than zero"),

  location: z.object({
    address: z.string().trim().min(3),
    city: z.string().trim().min(2),
    state: z.string().trim().min(2),
    country: z.string().trim().default("Nigeria"),
  }),

  images: z.array(z.string().url()).optional(),

  bedrooms: z.number().int().min(0).optional(),

  bathrooms: z.number().int().min(0).optional(),

  propertyType: z.enum([
    "apartment",
    "house",
    "land",
    "commercial",
    "other",
  ]),

  listingType: z.enum(["rent", "sale"]),

  status: z.enum(["available", "rented", "sold"]).optional(),
});

const updatePropertySchema = propertySchema.partial();

module.exports = {
  propertySchema,
  updatePropertySchema,
};