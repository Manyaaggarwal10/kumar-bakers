from app import app
from controllers.admin_controller import login_admin

with app.test_request_context('/admin/login', method='POST', json={'code': '121015'}) as ctx:
    print(ctx.request.is_json)
    print(ctx.request.get_json(silent=True))
    print(login_admin(ctx.request))
