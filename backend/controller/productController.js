import express from 'express';
import mongoose from 'mongoose';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

import { Product } from '../schemas/productSchema.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadsDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage:storage,
    limits: {
        fileSize: 5 * 1024 * 1024 
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'), false);
        }
    }
});

export const getProduct = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getOneProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createProduct = [
    upload.single('image'),
    async (req, res) => {
        try {
            let imageUrl = '';
            if (req.file) {
                imageUrl = `/uploads/${req.file.filename}`;
            }

            const newProduct = new Product({
                title: req.body.title,
                brand: req.body.brand,
                price: req.body.price,
                image_url: imageUrl,
                rating: req.body.rating
            });

            const savedProduct = await newProduct.save();
            res.status(201).json(savedProduct);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
];

export const productUpdate = [
    upload.single('image'),
    async (req, res) => {
        try {
            const updateData = {
                title: req.body.title,
                brand: req.body.brand,
                price: req.body.price,
                rating: req.body.rating,
            };
            if (req.file) {
                updateData.image_url = `/uploads/${req.file.filename}`;
            }

            const updatedProduct = await Product.findByIdAndUpdate(
                req.params.id,
                updateData,
                { new: true }
            );
            
            if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
            res.status(202).json(updatedProduct);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
];

export const deleteProducts = async (req, res) => {
    try {
        const deleted = await Product.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Product not found" });
        res.send("Product Deleted Successfully");
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
