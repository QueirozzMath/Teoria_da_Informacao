const fs=require('node:fs');fs.rmSync('dist',{recursive:true,force:true});fs.cpSync('site','dist',{recursive:true});console.log('Static site built: dist/');
