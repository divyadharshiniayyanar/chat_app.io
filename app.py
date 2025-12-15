from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Temporary storage for messages
messages = []

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/send", methods=["POST"])
def send_message():
    data = request.get_json()
    messages.append(data)
    return jsonify({"status": "Message sent"})

@app.route("/messages")
def get_messages():
    return jsonify(messages)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
