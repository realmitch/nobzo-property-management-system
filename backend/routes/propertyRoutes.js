const express = require("express");
const router = express.Router();

const {
  getProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} = require("../controllers/propertyController");

const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/authorize");
const validate = require("../middleware/validate");

const {
  propertySchema,
  updatePropertySchema,
} = require("../validators/propertyValidator");

/**
 * @swagger
 * tags:
 *   name: Properties
 *   description: Property management endpoints
 */

/**
 * @swagger
 * /api/properties:
 *   get:
 *     summary: Get all properties
 *     tags: [Properties]
 *     responses:
 *       200:
 *         description: Properties retrieved successfully
 */
router.get("/", getProperties);

/**
 * @swagger
 * /api/properties/{id}:
 *   get:
 *     summary: Get a property by ID
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Property ID
 *     responses:
 *       200:
 *         description: Property retrieved successfully
 *       404:
 *         description: Property not found
 */
router.get("/:id", getPropertyById);

/**
 * @swagger
 * /api/properties:
 *   post:
 *     summary: Create a new property
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - price
 *               - location
 *               - propertyType
 *               - listingType
 *             properties:
 *               title:
 *                 type: string
 *                 example: Luxury 3 Bedroom Apartment
 *               description:
 *                 type: string
 *                 example: A beautiful apartment in Lagos.
 *               price:
 *                 type: number
 *                 example: 3000000
 *               location:
 *                 type: object
 *                 properties:
 *                   address:
 *                     type: string
 *                     example: 15 Admiralty Way
 *                   city:
 *                     type: string
 *                     example: Lekki
 *                   state:
 *                     type: string
 *                     example: Lagos
 *                   country:
 *                     type: string
 *                     example: Nigeria
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *               bedrooms:
 *                 type: integer
 *                 example: 3
 *               bathrooms:
 *                 type: integer
 *                 example: 3
 *               propertyType:
 *                 type: string
 *                 enum: [apartment, house, land, commercial, other]
 *               listingType:
 *                 type: string
 *                 enum: [rent, sale]
 *     responses:
 *       201:
 *         description: Property created successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin permission required
 */
router.post(
  "/",
  protect,
  authorize("admin"),
  validate(propertySchema),
  createProperty
);

/**
 * @swagger
 * /api/properties/{id}:
 *   put:
 *     summary: Update an existing property
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Property ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [available, rented, sold]
 *     responses:
 *       200:
 *         description: Property updated successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin permission required
 *       404:
 *         description: Property not found
 */
router.put(
  "/:id",
  protect,
  authorize("admin"),
  validate(updatePropertySchema),
  updateProperty
);

/**
 * @swagger
 * /api/properties/{id}:
 *   delete:
 *     summary: Delete a property
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Property ID
 *     responses:
 *       200:
 *         description: Property deleted successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Admin permission required
 *       404:
 *         description: Property not found
 */
router.delete("/:id", protect, authorize("admin"), deleteProperty);

module.exports = router;