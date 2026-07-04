from PIL import Image, ImageDraw, ImageFont
import os

# Output directory
out_dir = "/mnt/data/favicons"
os.makedirs(out_dir, exist_ok=True)

# Base icon parameters
sizes = [16, 32, 180, 256]  # 16x16, 32x32, Apple Touch 180x180, preview 1200x630
base_text = "A"

# Colors
bg_color = (32, 0, 22)  # dark purple (matches site bg)
text_color = (255, 255, 255)

# Helper: make icon image
def make_icon(size, text=base_text):
    img = Image.new("RGBA", (size, size), bg_color)
    draw = ImageDraw.Draw(img)
    try:
        font_size = int(size * 0.6)
        font = ImageFont.truetype("DejaVuSans-Bold.ttf", font_size)
    except:
        font = ImageFont.load_default()
    w, h = draw.textsize(text, font=font)
    draw.text(((size-w)/2, (size-h)/2), text, fill=text_color, font=font)
    return img

# Generate icons
icon16 = make_icon(16)
icon32 = make_icon(32)
apple_touch = make_icon(180)

# Save PNGs
icon16.save(os.path.join(out_dir, "favicon-16x16.png"))
icon32.save(os.path.join(out_dir, "favicon-32x32.png"))
apple_touch.save(os.path.join(out_dir, "apple-touch-icon.png"))

# ICO (multi-res)
icon32.save(os.path.join(out_dir, "favicon.ico"), sizes=[(16,16),(32,32)])

# Preview image (1200x630)
preview = Image.new("RGB", (1200, 630), bg_color)
draw = ImageDraw.Draw(preview)
try:
    font = ImageFont.truetype("DejaVuSans-Bold.ttf", 220)
except:
    font = ImageFont.load_default()
w, h = draw.textsize("Ahmed", font=font)
draw.text(((1200-w)/2, (630-h)/2), "Ahmed", fill=text_color, font=font)
preview_path = os.path.join(out_dir, "preview.png")
preview.save(preview_path)

os.listdir(out_dir)
