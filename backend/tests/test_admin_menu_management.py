import os
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app import app, db
from models.category import Category
from models.item import Item


class AdminMenuManagementTests(unittest.TestCase):
    def setUp(self):
        app.config.update(TESTING=True, SQLALCHEMY_DATABASE_URI="sqlite:///:memory:")
        self.client = app.test_client()
        with app.app_context():
            db.drop_all()
            db.create_all()
            category = Category(name="Cakes")
            db.session.add(category)
            db.session.commit()

    def tearDown(self):
        with app.app_context():
            db.session.remove()
            db.drop_all()

    def test_add_category(self):
        response = self.client.post("/admin/category", json={"name": "Cookies"})
        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.get_json()["success"])

    def test_duplicate_category(self):
        response = self.client.post("/admin/category", json={"name": "  cakes  "})
        self.assertEqual(response.status_code, 400)
        self.assertFalse(response.get_json()["success"])

    def test_delete_category(self):
        with app.app_context():
            category = Category.query.first()
        response = self.client.delete(f"/admin/category/{category.id}")
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.get_json()["success"])

    def test_update_category(self):
        with app.app_context():
            category = Category.query.first()
        response = self.client.put(
            f"/admin/category/{category.id}",
            json={"name": "Updated Cakes"},
        )
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.get_json()["success"])

    def test_add_item(self):
        with app.app_context():
            category = Category.query.first()
        response = self.client.post(
            "/admin/item",
            json={"name": "Chocolate Truffle", "price": 650, "category_id": category.id},
        )
        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.get_json()["success"])

    def test_invalid_category_for_item(self):
        response = self.client.post(
            "/admin/item",
            json={"name": "Chocolate Truffle", "price": 650, "category_id": 999},
        )
        self.assertEqual(response.status_code, 400)
        self.assertFalse(response.get_json()["success"])

    def test_update_item(self):
        with app.app_context():
            category = Category.query.first()
            item = Item(name="Cake", price=500, category_id=category.id)
            db.session.add(item)
            db.session.commit()
            item_id = item.id

        response = self.client.put(
            f"/admin/item/{item_id}",
            json={"name": "Updated Cake", "price": 600},
        )
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.get_json()["success"])

    def test_delete_item(self):
        with app.app_context():
            category = Category.query.first()
            item = Item(name="Cake", price=500, category_id=category.id)
            db.session.add(item)
            db.session.commit()
            item_id = item.id

        response = self.client.delete(f"/admin/item/{item_id}")
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.get_json()["success"])


if __name__ == "__main__":
    unittest.main()
