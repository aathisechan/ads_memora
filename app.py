from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
app = Flask(__name__, static_folder="static", template_folder="templates")
CORS(app)
# Email configuration
SENDER_EMAIL = os.getenv("SENDER_EMAIL", "memoramsg25@gmail.com")
SENDER_PASSWORD = os.getenv("SENDER_PASSWORD", "ukrr dfln xjhj kzxv")
RECIPIENT_EMAIL = os.getenv("RECIPIENT_EMAIL", "memoraenterprises@gmail.com")
# -----------------------
# Landing page
# -----------------------
@app.route("/")
def home():
    return render_template("home.html")
# -----------------------
# Business 1 (Memora) routes
# -----------------------
@app.route("/memora", endpoint="index")
def memora_index():
    return render_template("business1/index.html")


@app.route("/memora/about", endpoint="about")
def memora_about():
    return render_template("business1/about.html")


@app.route("/memora/services", endpoint="services")
def memora_services():
    return render_template("business1/services.html")


@app.route("/memora/gallery", endpoint="gallery")
def memora_gallery():
    return render_template("business1/gallery.html")


@app.route("/memora/contact", endpoint="contact")
def memora_contact():
    return render_template("business1/contact.html")


@app.route("/memora/privacy-policy", endpoint="privacy_policy")
def memora_privacy_policy():
    return render_template("business1/privacy-policy.html")

# -----------------------
# Business 2 routes (duplicate content)
# -----------------------
@app.route("/business-two", endpoint="biz_index")
def business_two_index():
    return render_template("business2/index.html")


@app.route("/business-two/about", endpoint="biz_about")
def business_two_about():
    return render_template("business2/about.html")


@app.route("/business-two/services", endpoint="biz_services")
def business_two_services():
    return render_template("business2/services.html")


@app.route("/business-two/gallery", endpoint="biz_gallery")
def business_two_gallery():
    return render_template("business2/gallery.html")


@app.route("/business-two/contact", endpoint="biz_contact")
def business_two_contact():
    return render_template("business2/contact.html")


@app.route("/business-two/privacy-policy", endpoint="biz_privacy_policy")
def business_two_privacy_policy():
    return render_template("business2/privacy-policy.html")


# -----------------------
# API routes
# -----------------------
@app.route("/send-email", methods=["POST"])
def send_email():
    try:
        data = request.get_json() or {}
        name = data.get("name", "").strip()
        email = data.get("email", "").strip()
        message = data.get("message", "").strip()

        # Validate input
        if not name or not email or not message:
            return jsonify({"success": False, "message": "All fields are required"}), 400

        # Create email message
        msg = MIMEMultipart()
        msg["From"] = SENDER_EMAIL
        msg["To"] = RECIPIENT_EMAIL
        msg["Subject"] = f"New Contact Form Message from {name}"
        body = f"""
New message received from contact form:

Name: {name}
Email: {email}

Message:
{message}

---
This email was sent from the contact form on your website.
        """.strip()

        msg.attach(MIMEText(body, "plain"))

        # Connect to Gmail SMTP server
        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()
            server.login(SENDER_EMAIL, SENDER_PASSWORD)
            server.sendmail(SENDER_EMAIL, RECIPIENT_EMAIL, msg.as_string())

        return jsonify({"success": True, "message": "Message sent successfully!"}), 200

    except Exception as e:
        print(f"Error sending email: {str(e)}")
        return jsonify({"success": False, "message": f"Error sending email: {str(e)}"}), 500


if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    app.run(debug=True, port=port)

