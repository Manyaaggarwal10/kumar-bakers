from flask import jsonify

from models import db
from models.category import Category
from models.item import Item
from utils.auth import compare_admin_code


def _get_payload(req):
    payload = None

    if req.is_json:
        try:
            payload = req.get_json(silent=True)
        except Exception:
            payload = None
    elif req.form:
        payload = req.form.to_dict()

    return payload if isinstance(payload, dict) else None


def login_admin(req):
    payload = _get_payload(req)

    if not payload:
        return jsonify({"success": False, "message": "Admin code required"}), 400

    code = payload.get("code")

    if code is None:
        return jsonify({"success": False, "message": "Admin code required"}), 400

    if isinstance(code, str) and not code.strip():
        return jsonify({"success": False, "message": "Admin code required"}), 400

    if not isinstance(code, str):
        return jsonify({"success": False, "message": "Admin code required"}), 400

    if compare_admin_code(code.strip()):
        return jsonify({"success": True, "message": "Authentication successful"}), 200

    return jsonify({"success": False, "message": "Invalid admin code"}), 401


def create_category(req):
    payload = _get_payload(req)
    if not payload:
        return jsonify({"success": False, "message": "Category name required"}), 400

    name = payload.get("name")
    if not isinstance(name, str) or not name.strip():
        return jsonify({"success": False, "message": "Category name required"}), 400

    cleaned_name = name.strip()
    if Category.query.filter(db.func.lower(Category.name) == cleaned_name.lower()).first():
        return jsonify({"success": False, "message": "Category already exists"}), 400

    try:
        category = Category(name=cleaned_name)
        db.session.add(category)
        db.session.commit()
    except Exception:
        db.session.rollback()
        return jsonify({"success": False, "message": "Failed to create category"}), 500

    return jsonify({"success": True, "message": "Category created successfully"}), 201


def update_category(category_id, req):
    payload = _get_payload(req)
    if not payload:
        return jsonify({"success": False, "message": "Category name required"}), 400

    category = Category.query.get(category_id)
    if not category:
        return jsonify({"success": False, "message": "Category not found"}), 404

    name = payload.get("name")
    if not isinstance(name, str) or not name.strip():
        return jsonify({"success": False, "message": "Category name required"}), 400

    cleaned_name = name.strip()
    duplicate = (
        Category.query.filter(db.func.lower(Category.name) == cleaned_name.lower())
        .filter(Category.id != category_id)
        .first()
    )
    if duplicate:
        return jsonify({"success": False, "message": "Category already exists"}), 400

    try:
        category.name = cleaned_name
        db.session.commit()
    except Exception:
        db.session.rollback()
        return jsonify({"success": False, "message": "Failed to update category"}), 500

    return jsonify({"success": True, "message": "Category updated successfully"}), 200


def delete_category(category_id):
    category = Category.query.get(category_id)
    if not category:
        return jsonify({"success": False, "message": "Category not found"}), 404

    try:
        db.session.delete(category)
        db.session.commit()
    except Exception:
        db.session.rollback()
        return jsonify({"success": False, "message": "Failed to delete category"}), 500

    return jsonify({"success": True, "message": "Category deleted successfully"}), 200


def create_item(req):
    payload = _get_payload(req)
    if not payload:
        return jsonify({"success": False, "message": "Item data required"}), 400

    name = payload.get("name")
    price = payload.get("price")
    category_id = payload.get("category_id")

    if not isinstance(name, str) or not name.strip():
        return jsonify({"success": False, "message": "Item name required"}), 400

    if Item.query.filter(db.func.lower(Item.name) == name.strip().lower()).first():
        return jsonify({"success": False, "message": "Item already exists"}), 400

    if not isinstance(price, (int, float)) or price <= 0:
        return jsonify({"success": False, "message": "Price must be greater than 0"}), 400

    category = Category.query.get(category_id)
    if not category:
        return jsonify({"success": False, "message": "Category not found"}), 400

    try:
        item = Item(name=name.strip(), price=float(price), category_id=category.id)
        db.session.add(item)
        db.session.commit()
    except Exception:
        db.session.rollback()
        return jsonify({"success": False, "message": "Failed to create item"}), 500

    return jsonify({"success": True, "message": "Item created successfully"}), 201


def update_item(item_id, req):
    payload = _get_payload(req)
    if not payload:
        return jsonify({"success": False, "message": "Item data required"}), 400

    item = Item.query.get(item_id)
    if not item:
        return jsonify({"success": False, "message": "Item not found"}), 404

    if "name" in payload:
        name = payload.get("name")
        if not isinstance(name, str) or not name.strip():
            return jsonify({"success": False, "message": "Item name required"}), 400
        item.name = name.strip()

    if "price" in payload:
        price = payload.get("price")
        if not isinstance(price, (int, float)) or price <= 0:
            return jsonify({"success": False, "message": "Price must be greater than 0"}), 400
        item.price = float(price)

    if "category_id" in payload:
        category = Category.query.get(payload.get("category_id"))
        if not category:
            return jsonify({"success": False, "message": "Category not found"}), 400
        item.category_id = category.id

    try:
        db.session.commit()
    except Exception:
        db.session.rollback()
        return jsonify({"success": False, "message": "Failed to update item"}), 500

    return jsonify({"success": True, "message": "Item updated successfully"}), 200


def delete_item(item_id):
    item = Item.query.get(item_id)
    if not item:
        return jsonify({"success": False, "message": "Item not found"}), 404

    try:
        db.session.delete(item)
        db.session.commit()
    except Exception:
        db.session.rollback()
        return jsonify({"success": False, "message": "Failed to delete item"}), 500

    return jsonify({"success": True, "message": "Item deleted successfully"}), 200
