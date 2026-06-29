from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

root = Path('images')
root.mkdir(exist_ok=True)

specs = [
    ('hero.jpg', (900, 600), 'Cafe Hero', '#6f4e37', '#d4a017', 'Fresh Coffee'),
    ('about.jpg', (900, 600), 'About Cafe', '#4b2e1f', '#f0b24a', 'Warm Atmosphere'),
    ('coffee1.jpg', (800, 600), 'Cappuccino', '#5a3b2b', '#f8d98b', 'Coffee'),
    ('coffee2.jpg', (800, 600), 'Cold Coffee', '#2f4a4a', '#7dd3fc', 'Chilled Brew'),
    ('pizza.jpg', (800, 600), 'Pizza', '#b85c2a', '#f3c96b', 'Cheese Pizza'),
    ('burger.jpg', (800, 600), 'Burger', '#7b3f00', '#f4b942', 'Chicken Burger'),
    ('dessert.jpg', (800, 600), 'Dessert', '#7d2d2d', '#ffb347', 'Chocolate Delight'),
    ('customer1.jpg', (500, 500), 'Customer 1', '#5b3d2e', '#f2c94c', 'Happy Guest'),
    ('customer2.jpg', (500, 500), 'Customer 2', '#4e342e', '#f5a623', 'Loved It'),
    ('gallery1.jpg', (900, 600), 'Gallery 1', '#6b4f3a', '#e9c46a', 'Cafe Interior'),
    ('gallery2.jpg', (900, 600), 'Gallery 2', '#4e433a', '#c98a2a', 'Coffee Corner'),
    ('gallery3.jpg', (900, 600), 'Gallery 3', '#4f3a2f', '#f2bb7b', 'Fresh Pastries'),
    ('gallery4.jpg', (900, 600), 'Gallery 4', '#3c2d1e', '#d8a24d', 'Cozy Evening'),
    ('reservation.jpg', (900, 600), 'Reservation', '#5a2d0c', '#f3c66b', 'Book a Table'),
]

for name, size, title, color1, color2, subtitle in specs:
    img = Image.new('RGB', size, color1)
    draw = ImageDraw.Draw(img)
    for y in range(0, size[1], 40):
        draw.rectangle([0, y, size[0], y + 20], fill=(color2 if (y // 40) % 2 == 0 else color1))

    draw.ellipse([-80, -80, size[0] // 2 + 80, size[1] // 2 + 80], fill=color2)
    draw.ellipse([size[0] // 2 - 80, size[1] // 2 - 80, size[0] + 80, size[1] + 80], fill=(color1 if color1 != '#6f4e37' else '#8b5a3c'))

    panel = Image.new('RGBA', size, (0, 0, 0, 0))
    pdraw = ImageDraw.Draw(panel)
    pdraw.rounded_rectangle([80, 120, size[0] - 80, size[1] - 120], radius=30, fill=(255, 255, 255, 180))
    img.paste(panel, (0, 0), panel)

    try:
        font_big = ImageFont.truetype('arial.ttf', 44)
        font_small = ImageFont.truetype('arial.ttf', 24)
    except Exception:
        font_big = ImageFont.load_default()
        font_small = ImageFont.load_default()

    draw = ImageDraw.Draw(img)
    draw.text((120, 180), title, fill='#2f241d', font=font_big)
    draw.text((120, 240), subtitle, fill='#6f4e37', font=font_small)
    img.save(root / name, quality=95)

print('Created images:', ', '.join(p.name for p in sorted(root.glob('*'))))
