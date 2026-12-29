from pathlib import Path
from zipfile import ZipFile
from PIL import Image,ImageOps,ImageDraw
import sys
out=Path('assets/live');out.mkdir(exist_ok=True)
sheet=Image.new('RGB',(1000,780));draw=ImageDraw.Draw(sheet)
with ZipFile(sys.argv[1]) as z:
 names=sorted(n for n in z.namelist() if n.lower().endswith('.jpg'))
 assert len(names)==12
 for i,n in enumerate(names):
  with z.open(n) as f,Image.open(f) as img:
   print(i,n,img.size);img.draft('RGB',(1700,1200));im=ImageOps.exif_transpose(img).convert('RGB')
  im.thumbnail((1920,1920),Image.Resampling.LANCZOS);im.info.clear()
  im.save(out/f'{i:02}.webp',quality=84)
  im.thumbnail((640,640),Image.Resampling.LANCZOS);im.save(out/f'{i:02}-sm.webp',quality=77)
  x=i%4*250;y=i//4*260;im.thumbnail((245,230));sheet.paste(im,(x,y));draw.text((x,y+232),str(i)+' '+n,fill='white')
sheet.save('dogfood-output/screenshots/contact.jpg',quality=90)
