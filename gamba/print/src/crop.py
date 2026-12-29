"""講義ページの図（img/*_answer.png）の、上の題とまわりの余白を切り、印刷用の JPEG にする。使い方： python3 -I crop.py 出力先   （要 Pillow）"""
import sys, os, glob
from PIL import Image, ImageChops
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../img'); O = sys.argv[1]; os.makedirs(O, exist_ok=True)
for f in glob.glob(S + '/*_answer.png'):
    a = Image.open(f).convert('RGB'); w, h = a.size; a = a.crop((0, int(h * (.118 if w == 1400 else .098)), w, h))
    b = ImageChops.difference(a, Image.new('RGB', a.size, 'white')).convert('L').point(lambda v: 255 if v > 6 else 0).getbbox()
    a.crop(b).resize([round((b[k + 2] - b[k]) * .8) for k in (0, 1)], Image.LANCZOS).save(f"{O}/{os.path.basename(f)[:-11]}.jpg", quality=86)
