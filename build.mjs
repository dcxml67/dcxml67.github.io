import { copyFileSync, mkdirSync, rmSync } from 'node:fs';
rmSync('dist',{recursive:true,force:true});mkdirSync('dist',{recursive:true});
for(const file of ['index.html','styles.css','home.js','favicon.svg','og.png','robots.txt','sitemap.xml','project-pointedge.html','project-scraper.html','project.js','app.js','content.js'])copyFileSync(file,`dist/${file}`);
