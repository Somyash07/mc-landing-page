from flask import Flask, render_template

app = Flask(__name__)


@app.route('/')
def home():
    """Main route - ScrollCraft version"""
    return render_template('index-scroll.html')


@app.route('/original')
def original():
    """Original static version"""
    return render_template('index-original.html')


if __name__ == '__main__':
    app.run(debug=True, port=5002)