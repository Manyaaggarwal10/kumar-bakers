from flask import Blueprint, jsonify, request
from sqlalchemy import text

from controllers.admin_controller import (
    create_category,
    create_item,
    delete_category,
    delete_item,
    login_admin,
    update_category,
    update_item,
)
from models import db

admin_bp = Blueprint("admin", __name__, url_prefix="/admin")


@admin_bp.route("/health", methods=["GET"])
def health():
    try:
        with db.engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        return jsonify({"status": "OK", "database": "Connected"})
    except Exception:
        return jsonify({"status": "ERROR", "database": "Disconnected"}), 500


@admin_bp.route("/login", methods=["POST"])
def login():
    return login_admin(request)


@admin_bp.route("/category", methods=["POST"])
def add_category():
    return create_category(request)


@admin_bp.route("/category/<int:category_id>", methods=["PUT"])
def edit_category(category_id):
    return update_category(category_id, request)


@admin_bp.route("/category/<int:category_id>", methods=["DELETE"])
def remove_category(category_id):
    return delete_category(category_id)


@admin_bp.route("/item", methods=["POST"])
def add_item():
    return create_item(request)


@admin_bp.route("/item/<int:item_id>", methods=["PUT"])
def edit_item(item_id):
    return update_item(item_id, request)


@admin_bp.route("/item/<int:item_id>", methods=["DELETE"])
def remove_item(item_id):
    return delete_item(item_id)
