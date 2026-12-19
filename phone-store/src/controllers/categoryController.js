import Category from "../models/Category.js";

class CategoryController {
  async createCotegory(req, res) {
    // создание
    try {
      const { name, description } = req.body;
      if (!name) {
        return res.status(400).json("заполни полe");
      }
      const existing = await Category.findOne({ name });

      if (existing) {
        return res.status(400).json("название уже существует");
      }

      const category = await Category.create({ name, description });
      res.status(201).json(category);
    } catch (error) {
      res.status(400).json("ошибка при создание категории" + error);
    }
  }

  async getCotegory(req, res) {
    // получение всех
    try {
      const categories = await Category.find();
      res.status(200).json(categories);
    } catch (error) {
      res.status(400).json("ошибка при получение  категории" + error);
    }
  }
}

export default new CategoryController();
