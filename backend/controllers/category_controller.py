from flask import jsonify
from sqlalchemy.orm import selectinload

from models.category import Category


def _item_sort_key(item):
    return item.name.lower()


def _build_menu_payload(categories, search_query=None):
    normalized_query = (search_query or "").strip().lower()
    payload = []

    for category in sorted(categories, key=lambda category: category.name.lower()):
        if normalized_query:
            category_name_matches = normalized_query in category.name.lower()
            if not category_name_matches:
                matched_items = [
                    item for item in category.items if normalized_query in item.name.lower()
                ]
                if not matched_items:
                    continue
                items = sorted(matched_items, key=_item_sort_key)
            else:
                items = sorted(category.items, key=_item_sort_key)
        else:
            items = sorted(category.items, key=_item_sort_key)

        payload.append(
            {
                "id": category.id,
                "name": category.name,
                "items": [
                    {
                        "id": item.id,
                        "name": item.name,
                        "price": float(item.price),
                    }
                    for item in items
                ],
            }
        )

    return payload


def get_menu():
    try:
        categories = (
            Category.query.options(selectinload(Category.items))
            .order_by(Category.name.asc())
            .all()
        )
        return jsonify(_build_menu_payload(categories)), 200
    except Exception as exc:
        return jsonify({"error": str(exc)}), 500


def search_menu(search_query):
    try:
        if not search_query:
            return get_menu()

        categories = (
            Category.query.options(selectinload(Category.items))
            .order_by(Category.name.asc())
            .all()
        )
        return jsonify(_build_menu_payload(categories, search_query)), 200
    except Exception as exc:
        return jsonify({"error": str(exc)}), 500
