import Product, { IProduct } from "../models/Product";
import { GetAllProductsParams, Pagination, ProductType } from "../types";

export const getAllProducts = async ({
  q,
  sort,
  order = 'asc',
  page = 1,
  limit = 10,
  inStock,
}: GetAllProductsParams): Promise<Pagination<ProductType>> => {
  try {
    const skip = (page - 1) * limit;

    const filter: any = {};
    if (q) filter.name = { $regex: q, $options: 'i' }; 
    if (inStock !== undefined) filter.stock = { $gt: 0 };

    const sortConfig: any = {};
    if (sort === 'price') sortConfig.price = order === 'desc' ? -1 : 1;
    if (sort === 'name') sortConfig.name = order === 'desc' ? -1 : 1;

    const products = await Product.find(filter)
      .sort(sortConfig)
      .skip(skip)
      .limit(limit);

    const totalProducts = await Product.countDocuments(filter);

    const totalPages = Math.ceil(totalProducts / limit);

    const transformedProducts: ProductType[] = products.map((product: any) => ({
      id: product._id.toString(),
      name: product.name,
      price: product.price,
      stock: product.stock,
      description: product.description,
      imageUrl: product.imageUrl,
      category: product.category,
    }));

    return {
      content: transformedProducts,
      totalProducts,
      page,
      totalPages,
    };
  } catch (error) {
    throw new Error('Error fetching products');
  }
};

export const getProductById = async (id: string): Promise<IProduct | null> => {
  try {
    const product = await Product.findById(id).exec();

    if (!product) {
      return null;
    }

    return product;
  } catch (error) {
    console.error(error);
    throw new Error("Error fetching product by ID");
  }
};

export const createProduct = async (productData: IProduct): Promise<IProduct> => {
  try {
    const newProduct = new Product(productData);
    const savedProduct = await newProduct.save();

    return savedProduct;
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      throw new Error('Product validation failed: ' + error.message);
    }
    console.error(error);
    throw new Error("Error creating product: " + error.message);
  }
};