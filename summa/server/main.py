## Initializing the Backend

from flask import Flask, jsonify, request
from flask_cors import CORS
from decode import decode_bp

app = Flask(__name__)
app.register_blueprint(decode_bp, url_prefix='/decode')
CORS(app)

@app.route('/hello')
def main_check():
  return jsonify({
    "message" : "Checking the main file connection"
    })

if __name__ == "__main__":
  app.run(debug=True)