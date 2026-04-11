import os

path = r"c:\Users\SARTHAK\OneDrive\Desktop\greentag\frontend\src\app"

replacements = {
    "text-slate-400": "text-slate-600",
    "text-slate-500": "text-slate-800", # Need to ensure good contrast, slate-700 to 800 is a good bump. So 500 becomes 800.
    "text-slate-600": "text-slate-800",
    "text-gray-400": "text-slate-600",
    "text-gray-500": "text-slate-700",
    "text-gray-600": "text-slate-800",
    "text-gray-300": "text-slate-500",
    "text-white/40": "text-slate-500",
}

for root, _, files in os.walk(path):
    for f in files:
        if f.endswith(".tsx") or f.endswith(".ts") or f.endswith(".css"):
            fp = os.path.join(root, f)
            try:
                with open(fp, "r", encoding="utf-8") as file:
                    content = file.read()
                
                original = content
                for k, v in replacements.items():
                    content = content.replace(k, v)
                
                if content != original:
                    with open(fp, "w", encoding="utf-8") as file:
                        file.write(content)
                    print(f"Updated {fp}")
            except Exception as e:
                print(f"Failed {fp}: {e}")
