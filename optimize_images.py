from PIL import Image
from pathlib import Path

# Source image folder
SOURCE_FOLDER = Path("assets/images")

# Destination folder for optimised images
OUTPUT_FOLDER = SOURCE_FOLDER / "optimized"

# Create output folder if it doesn't exist
OUTPUT_FOLDER.mkdir(parents=True, exist_ok=True)

# Image optimisation settings
QUALITY = 82

# Supported image formats
SUPPORTED_FORMATS = {".png", ".jpg", ".jpeg"}

for image_path in SOURCE_FOLDER.iterdir():

    if image_path.suffix.lower() not in SUPPORTED_FORMATS:
        continue

    if not image_path.is_file():
        continue

    try:
        with Image.open(image_path) as image:

            output_path = OUTPUT_FOLDER / f"{image_path.stem}.webp"

            image.save(
                output_path,
                "WEBP",
                quality=QUALITY,
                method=6
            )

            original_size = image_path.stat().st_size / 1024
            optimized_size = output_path.stat().st_size / 1024

            reduction = (
                (original_size - optimized_size) / original_size
            ) * 100

            print(f"\nImage: {image_path.name}")
            print(f"Original: {original_size:.2f} KB")
            print(f"Optimized: {optimized_size:.2f} KB")
            print(f"Reduced by: {reduction:.2f}%")

    except Exception as error:
        print(f"Could not process {image_path.name}: {error}")

print("\nImage optimization completed!")