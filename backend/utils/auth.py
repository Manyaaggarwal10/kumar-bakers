import os

from dotenv import load_dotenv

basedir = os.path.dirname(os.path.dirname(__file__))
load_dotenv(os.path.join(basedir, ".env"))


def compare_admin_code(received_code):
    expected_code = os.getenv("ADMIN_CODE", "")
    if not expected_code:
        return False
    return received_code == expected_code
