from flask import Flask, jsonify
from flask_cors import CORS

from config import SQLALCHEMY_DATABASE_URI, SQLALCHEMY_TRACK_MODIFICATIONS
from models import db
from models.category import Category
from models.item import Item
from routes.category_routes import category_bp
from routes.item_routes import item_bp
from routes.admin_routes import admin_bp

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = SQLALCHEMY_DATABASE_URI
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = SQLALCHEMY_TRACK_MODIFICATIONS

CORS(app)
db.init_app(app)

app.register_blueprint(category_bp)
app.register_blueprint(item_bp)
app.register_blueprint(admin_bp)


@app.route("/", methods=["GET"])
def root():
    return jsonify({"status": "Backend Running", "project": "Kumar Bakers Menu"})


with app.app_context():
    db.create_all()


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )
