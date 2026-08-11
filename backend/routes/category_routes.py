from flask import Blueprint, request

from controllers.category_controller import get_menu, search_menu

category_bp = Blueprint("category", __name__, url_prefix="/")


@category_bp.route("/menu", methods=["GET"])
def menu():
    return get_menu()


@category_bp.route("/menu/search", methods=["GET"])
def menu_search():
    return search_menu(request.args.get("q", ""))
