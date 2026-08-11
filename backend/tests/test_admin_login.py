import os
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app import app, db


class AdminLoginTests(unittest.TestCase):
    def setUp(self):
        app.config.update(TESTING=True, SQLALCHEMY_DATABASE_URI="sqlite:///:memory:")
        self.client = app.test_client()
        with app.app_context():
            db.drop_all()
            db.create_all()

    def tearDown(self):
        with app.app_context():
            db.session.remove()
            db.drop_all()

    def test_correct_code_authenticates(self):
        expected_code = os.getenv("ADMIN_CODE", "")
        response = self.client.post(
            "/admin/login",
            json={"code": expected_code},
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.get_json()["success"], True)
        self.assertEqual(response.get_json()["message"], "Authentication successful")

    def test_wrong_code_returns_401(self):
        response = self.client.post(
            "/admin/login",
            json={"code": "000000"},
        )
        self.assertEqual(response.status_code, 401)
        self.assertEqual(response.get_json()["success"], False)
        self.assertEqual(response.get_json()["message"], "Invalid admin code")

    def test_missing_code_returns_400(self):
        response = self.client.post(
            "/admin/login",
            json={},
        )
        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.get_json()["success"], False)
        self.assertEqual(response.get_json()["message"], "Admin code required")

    def test_empty_code_returns_400(self):
        response = self.client.post(
            "/admin/login",
            json={"code": ""},
        )
        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.get_json()["success"], False)
        self.assertEqual(response.get_json()["message"], "Admin code required")


if __name__ == "__main__":
    unittest.main()
