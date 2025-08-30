"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var productSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    imageUrl: { type: String },
    stock: { type: Number },
    category: { type: String, required: true },
}, { timestamps: true });
var Product = mongoose_1.default.model("Product", productSchema);
exports.default = Product;
