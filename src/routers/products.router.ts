import { Router } from "express";
import { getAllProducts, getProductById, createProduct } from "../services/products.service"; // Importar los servicios
import { body, validationResult } from 'express-validator';

const router = Router();

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     description: Retrieve a list of all products in the system with optional filters and pagination.
 *     parameters:
 *       - in: query
 *         name: q
 *         required: false
 *         description: Search term for product name
 *         schema:
 *           type: string
 *       - in: query
 *         name: sort
 *         required: false
 *         description: Sort the products by price or name (e.g., "price", "name")
 *         schema:
 *           type: string
 *       - in: query
 *         name: order
 *         required: false
 *         description: Order direction ("asc" or "desc")
 *         schema:
 *           type: string
 *       - in: query
 *         name: page
 *         required: false
 *         description: Page number for pagination
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         required: false
 *         description: Limit the number of products per page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: inStock
 *         required: false
 *         description: Filter products by availability (true for available products)
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: A list of products.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
router.get("/", async (req, res) => {
  try {
    const { q, sort, order = "asc", page = "1", limit = "10", inStock } = req.query;

    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10); 

    if (isNaN(pageNum) || isNaN(limitNum)) {
      return res.status(400).json({ error: "Invalid page or limit" });
    }

    const products = await getAllProducts({
      q,
      sort,
      order,
      page: pageNum,
      limit: limitNum,
      inStock,
    });

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

router.post(
  "/", 
  body('name').notEmpty().withMessage('Product name is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  body('category').trim().escape().notEmpty().withMessage('Category is required'),
  body('description').optional().trim().escape(),
  body('imageUrl').optional().isURL().withMessage('Invalid image URL'),

  async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const newProduct = await createProduct(req.body);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(400).json({ error: "Failed to create product" });
  }
});

export default router;
