import fs from "fs"
import zlib from "zlib"
import { createCipheriv, randomBytes } from "crypto"
import { Transform } from "stream"

class EncryptStream extends Transform {
    constructor(key, vector) {
        super()
        this.key = key
        this.vector = vector
    }

    _transform(chunk, encoding, callback) {
        const cipher = createCipheriv("aes-256-cbc", this.key, this.vector)
        const encrypted = Buffer.concat([cipher.update(chunk), cipher.final()])
        this.push(encrypted)
        callback()
    }
}

const key = randomBytes(32)
const vector = randomBytes(16)

const readableStream = fs.createReadStream("input.txt")

const gzipStream = zlib.createGzip()

const encryptStream = new EncryptStream(key, vector)

const writeableStream = fs.createWriteStream("output.txt.gz.enc")

readableStream.pipe(gzipStream).pipe(encryptStream).pipe(writeableStream)

console.log("streaming -> reading -> compressing ");
