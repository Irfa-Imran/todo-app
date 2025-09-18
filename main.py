from flask import Flask, render_template, request, redirect, url_for, jsonify
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime, timezone

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = "sqlite:///todo.db"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

class Todo(db.Model):
    sno = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.Text, nullable=False)
    desc = db.Column(db.Text, nullable=False)
    date_created = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def __repr__(self):
        return f"{self.sno}- {self.title}"


@app.route("/", methods=["GET", "POST"])
def home():
    if request.method == "POST":
        title = request.form["todo-title"]
        desc = request.form['todo-desc']

        if title and desc:
            todo = Todo(title=title, desc=desc)
            db.session.add(todo)
            db.session.commit()
        return redirect(url_for("home"))

    alltodo = Todo.query.all()
    return render_template("index.html", alltodo=alltodo)

@app.route("/delete/<int:sno>", methods = ["DELETE"])
def delete(sno):
    todo = Todo.query.get_or_404(sno)
    db.session.delete(todo)
    db.session.commit()
    return jsonify(success=True)

@app.route("/update/<int:sno>", methods=["GET", "POST"])
def update(sno):
    if request.method == "POST":
        title = request.form["todo-title"]
        desc = request.form['todo-desc']

        if title and desc:
            todo = Todo.query.filter_by(sno=sno).first()
            todo.title = title
            todo.desc = desc
            db.session.add(todo)
            db.session.commit()
        return redirect(url_for("home"))
    
    todo = Todo.query.filter_by(sno=sno).first()
    return render_template("update.html", todo=todo)

if __name__ == "__main__":
    app.run(debug=True)