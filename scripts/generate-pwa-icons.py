import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "icons"
OUT_DIR.mkdir(parents=True, exist_ok=True)

BG_HEX = (6, 16, 28, 255)


def draw_emblem(size: int, rounded: bool, scale_factor: float) -> Image.Image:
    ss = size * 4
    canvas = Image.new("RGBA", (ss, ss), (0, 0, 0, 0) if rounded else BG_HEX)

    # Background with subtle dual-game radial glow
    bg = Image.new("RGBA", (ss, ss), BG_HEX)
    glow = Image.new("RGBA", (ss, ss), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)

    r_cyan = int(ss * 0.48)
    cx1, cy1 = int(ss * 0.28), int(ss * 0.26)
    gdraw.ellipse((cx1 - r_cyan, cy1 - r_cyan, cx1 + r_cyan, cy1 + r_cyan), fill=(56, 189, 248, 58))

    r_gold = int(ss * 0.46)
    cx2, cy2 = int(ss * 0.74), int(ss * 0.76)
    gdraw.ellipse((cx2 - r_gold, cy2 - r_gold, cx2 + r_gold, cy2 + r_gold), fill=(245, 158, 11, 56))

    glow = glow.filter(ImageFilter.GaussianBlur(radius=ss * 0.14))
    bg = Image.alpha_composite(bg, glow)

    if rounded:
        mask = Image.new("L", (ss, ss), 0)
        mdraw = ImageDraw.Draw(mask)
        radius = int(ss * 0.22)
        mdraw.rounded_rectangle((0, 0, ss - 1, ss - 1), radius=radius, fill=255)
        canvas.paste(bg, (0, 0), mask)
    else:
        canvas = bg

    art = Image.new("RGBA", (ss, ss), (0, 0, 0, 0))
    adraw = ImageDraw.Draw(art)
    cx, cy = ss * 0.5, ss * 0.5
    rad = ss * 0.42 * scale_factor

    # Subtle outer orbital ring (split cyan & amber arcs)
    ring_box = (cx - rad, cy - rad, cx + rad, cy + rad)
    ring_w = max(4, int(ss * 0.022 * scale_factor))
    adraw.arc(ring_box, start=145, end=315, fill=(56, 189, 248, 210), width=ring_w)
    adraw.arc(ring_box, start=335, end=125, fill=(245, 158, 11, 210), width=ring_w)

    # Inner faint slate tech circle
    inner_r = rad * 0.80
    adraw.ellipse(
        (cx - inner_r, cy - inner_r, cx + inner_r, cy + inner_r),
        outline=(148, 163, 184, 52),
        width=max(2, int(ring_w * 0.42)),
    )

    # Orbital chevron (Orbital Breach crest)
    s = rad * 0.78
    cy_ship = cy - s * 0.04
    top = (cx, cy_ship - s * 0.76)
    wing_r = (cx + s * 0.68, cy_ship + s * 0.46)
    notch = (cx, cy_ship + s * 0.20)
    wing_l = (cx - s * 0.68, cy_ship + s * 0.46)
    spine_mid = (cx, cy_ship - s * 0.24)

    # Shadow / depth wing halves
    adraw.polygon([top, wing_r, notch, spine_mid], fill=(14, 165, 233, 255))
    adraw.polygon([top, spine_mid, notch, wing_l], fill=(56, 189, 248, 255))
    # Crisp bright bevel ridge along upper leading edge
    adraw.polygon([top, (cx + s * 0.26, cy_ship - s * 0.16), spine_mid, (cx - s * 0.26, cy_ship - s * 0.16)], fill=(186, 230, 253, 235))

    # Golden core crystal (Deep Core Tycoon crest) nestled below notch
    gem_cy = cy + s * 0.40
    gw = s * 0.26
    gh = s * 0.31
    g_top = (cx, gem_cy - gh)
    g_right = (cx + gw, gem_cy)
    g_bot = (cx, gem_cy + gh * 0.92)
    g_left = (cx - gw, gem_cy)
    adraw.polygon([g_top, g_right, g_bot, g_left], fill=(245, 158, 11, 255))
    adraw.polygon([g_top, (cx, gem_cy), g_left], fill=(253, 224, 71, 255))
    adraw.polygon([g_top, g_right, (cx, gem_cy)], fill=(251, 191, 36, 255))

    # Subtle glowing halo behind artwork
    art_glow = art.filter(ImageFilter.GaussianBlur(radius=ss * 0.025))
    canvas = Image.alpha_composite(canvas, art_glow)
    canvas = Image.alpha_composite(canvas, art)

    if rounded:
        bdraw = ImageDraw.Draw(canvas)
        radius = int(ss * 0.22)
        bdraw.rounded_rectangle(
            (ring_w // 4, ring_w // 4, ss - 1 - ring_w // 4, ss - 1 - ring_w // 4),
            radius=radius,
            outline=(125, 211, 252, 68),
            width=max(2, int(ss * 0.008)),
        )

    out = canvas.resize((size, size), Image.Resampling.LANCZOS)
    return out


def main() -> None:
    targets = [
        ("icon-192.png", 192, True, 0.92),
        ("icon-512.png", 512, True, 0.92),
        ("icon-maskable-512.png", 512, False, 0.72),
        ("apple-touch-icon-180.png", 180, False, 0.86),
    ]
    for filename, size, rounded, scale_factor in targets:
        img = draw_emblem(size, rounded=rounded, scale_factor=scale_factor)
        dest = OUT_DIR / filename
        if not rounded:
            img = img.convert("RGB")
        img.save(dest, format="PNG", optimize=True)
        print(f"Generated {dest.relative_to(ROOT)} ({size}x{size})")


if __name__ == "__main__":
    main()
