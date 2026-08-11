from pathlib import Path
import os
from urllib.parse import quote_plus

from dotenv import load_dotenv
from sqlalchemy import create_engine, text

basedir = Path(__file__).resolve().parent
load_dotenv(basedir / ".env")

MYSQL_HOST = os.getenv("MYSQL_HOST", "")
MYSQL_PORT = os.getenv("MYSQL_PORT", "3306")
MYSQL_USER = os.getenv("MYSQL_USER", "")
MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD", "")
MYSQL_DATABASE = os.getenv("MYSQL_DATABASE", "")

sqlite_uri = f"sqlite:///{basedir / 'menu.sqlite3'}"

if MYSQL_HOST and MYSQL_USER and MYSQL_PASSWORD and MYSQL_DATABASE:
    encoded_user = quote_plus(MYSQL_USER)
    encoded_password = quote_plus(MYSQL_PASSWORD)
    mysql_uri = (
        f"mysql+pymysql://{encoded_user}:{encoded_password}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DATABASE}"
    )
    try:
        with create_engine(mysql_uri).connect() as connection:
            connection.execute(text("SELECT 1"))
        SQLALCHEMY_DATABASE_URI = mysql_uri
    except Exception:
        SQLALCHEMY_DATABASE_URI = sqlite_uri
else:
    SQLALCHEMY_DATABASE_URI = sqlite_uri

SQLALCHEMY_TRACK_MODIFICATIONS = False
