import os
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app import app, db
from models.category import Category
from models.item import Item


class MenuApiTests(unittest.TestCase):
    def setUp(self):
        app.config.update(TESTING=True, SQLALCHEMY_DATABASE_URI="sqlite:///:memory:")
        self.client = app.test_client()
        with app.app_context():
            db.drop_all()
            db.create_all()
            cakes = Category(name="Cakes")
            chinese = Category(name="Chinese")
            db.session.add_all([cakes, chinese])
            db.session.flush()
            db.session.add_all([
                Item(name="Chocolate Truffle", price=650, category_id=cakes.id),
                Item(name="Vanilla Cake", price=500, category_id=cakes.id),
                Item(name="Chowmein", price=300, category_id=chinese.id),
            ])
            db.session.commit()

    def tearDown(self):
        with app.app_context():
            db.session.remove()
            db.drop_all()

    def test_get_menu_returns_alphabetized_categories_and_items(self):
        response = self.client.get("/menu")
        self.assertEqual(response.status_code, 200)

        payload = response.get_json()
        self.assertEqual(payload[0]["name"], "Cakes")
        self.assertEqual(payload[1]["name"], "Chinese")
        self.assertEqual([item["name"] for item in payload[0]["items"]], ["Chocolate Truffle", "Vanilla Cake"])

    def test_search_menu_filters_by_category_and_item_names(self):
        response = self.client.get("/menu/search?q=truffle")
        self.assertEqual(response.status_code, 200)

        payload = response.get_json()
        self.assertEqual(len(payload), 1)
        self.assertEqual(payload[0]["name"], "Cakes")
        self.assertEqual(payload[0]["items"], [{"id": 1, "name": "Chocolate Truffle", "price": 650.0}])


if __name__ == "__main__":
    unittest.main()
