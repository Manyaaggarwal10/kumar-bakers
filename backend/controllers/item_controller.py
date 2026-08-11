from flask import jsonify


def placeholder():
    return jsonify({"message": "item controller"}), 200
