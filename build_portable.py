from pathlib import Path
import base64
p=Path(__file__).parent
css=(p/'styles.css').read_text().replace("url('vazirmatn.woff2')","url(data:font/woff2;base64,"+base64.b64encode((p/'vazirmatn.woff2').read_bytes()).decode()+")")
html=(p/'index.html').read_text().replace('<link rel="stylesheet" href="styles.css">','<style>'+css+'</style>').replace('<script src="script.js"></script>','<script>'+(p/'script.js').read_text()+'</script>')
(p/'Badge-Checker.html').write_text(html)
