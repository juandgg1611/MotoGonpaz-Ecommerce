import os
from PIL import Image

def process_image(img_path, out_path, size=800, padding_pct=0.10):
    # Open image
    img = Image.open(img_path).convert("RGBA")
    data = img.getdata()

    # Create a mask of non-white pixels
    # We treat any pixel brighter than (235, 235, 235) as background
    mask = Image.new("L", img.size, 0)
    mask_data = []
    for item in data:
        # If it's very close to white, we consider it background (transparent)
        if item[0] > 235 and item[1] > 235 and item[2] > 235:
            mask_data.append(0)
        else:
            mask_data.append(255)
            
    mask.putdata(mask_data)
    
    # Get bounding box of the actual product
    bbox = mask.getbbox()
    
    if bbox:
        # Crop image and mask to the product's bounds
        cropped = img.crop(bbox)
        alpha = mask.crop(bbox)
        cropped.putalpha(alpha)
    else:
        cropped = img

    # We want a perfectly square output image of 'size' (e.g. 800x800)
    # The inner product size should leave some padding so it doesn't touch the borders
    target_inner_size = int(size * (1 - 2 * padding_pct))
    
    # Calculate scale factor to make the longest edge fit exactly in the target inner size
    scale = min(target_inner_size / cropped.width, target_inner_size / cropped.height)
    new_w = int(cropped.width * scale)
    new_h = int(cropped.height * scale)
    
    # Resize the cropped product
    resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Create the final square transparent canvas
    final_img = Image.new("RGBA", (size, size), (255, 255, 255, 0))
    
    # Paste the product exactly in the center
    paste_x = (size - new_w) // 2
    paste_y = (size - new_h) // 2
    final_img.paste(resized, (paste_x, paste_y), resized)
    
    # Save as WEBP for modern web optimization (supports transparency, smaller size)
    out_path_webp = os.path.splitext(out_path)[0] + ".webp"
    
    os.makedirs(os.path.dirname(out_path_webp), exist_ok=True)
    final_img.save(out_path_webp, "WEBP", quality=90)
    return out_path_webp

base_dir = r"c:\Users\Juand\Documents\A-DESKTOP\MotoGonpaz\img\bebidas"
out_dir = r"c:\Users\Juand\Documents\A-DESKTOP\MotoGonpaz\img\bebidas_pro"

print("Iniciando el procesamiento de imágenes...")

for root, dirs, files in os.walk(base_dir):
    for f in files:
        if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
            img_path = os.path.join(root, f)
            rel_path = os.path.relpath(img_path, base_dir)
            out_path = os.path.join(out_dir, rel_path)
            print(f"Procesando: {f}")
            try:
                process_image(img_path, out_path)
            except Exception as e:
                print(f"❌ Error con {f}: {e}")

print("✅ ¡Procesamiento completado! Revisa la carpeta img/bebidas_pro")
