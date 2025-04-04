// CRUD logic for "items"
import { Request, Response, NextFunction } from 'express';
import { items, Item } from '../models/items'

//create an item
export const createItem = (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name } = req.body
        const newItem: Item = { id: Date.now(), name };
        items.push(newItem)
        // Save to database or perform any other operation here
        res.status(201).json(newItem)
    } catch (error) {
        next(error)
    }
}

// Read all items
export const getItems = (req: Request, res: Response, next: NextFunction) => {
    try {
        res.json(items);
    } catch (error) {
        next(error);
    }
};

// read single item
export const getItemById = (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = parseInt(req.params.id, 10);
        const item = items.find(i => i.id === id);
        if (!item) {
            res.status(404).json({ message: 'Item not found' });
            return;
        }
        res.json(item)
    } catch (error) {
        next(error)
    }
}

// Update an item
export const updateItem = (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = parseInt(req.params.id, 10);
        const index = items.findIndex(i => i.id === id);
        if (index === -1) {
            res.status(404).json({ message: 'Item not found' });
            return;
        }
        const { name } = req.body;
        items[index].name = name;
        res.json(items[index])
    } catch (error) {
        next(error)
    }
}

// Delete an item
export const deleteItem = (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = parseInt(req.params.id, 10);
        const index = items.findIndex(i => i.id === id);
        if (index === -1) {
            res.status(404).json({ message: 'Item not found' });
            return;
        }
        items.splice(index, 1);
        res.status(204).send()
    } catch (error) {
        next(error)
    }
}