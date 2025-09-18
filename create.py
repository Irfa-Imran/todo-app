from main import app, db

with app.app_context():
    db.create_all()
    print("database table created")