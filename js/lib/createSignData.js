import { aamva } from "@digitalbazaar/pdf417-dl-canonicalizer";
import { canonize } from "./canonize.js"
import {
  createHasher,
  hashCanonizedProof,
  stringToUtf8Bytes
} from '@digitalbazaar/di-sd-primitives';

const {
  hash,
  base64UrlFromPdfBytes,
  canonicalize,
} = aamva;


export async function createSignData({
  xi,
  document,
  proof,
  documentLoader
}) {
  const options = {documentLoader};

  // create hash from `extraInformation`
  const hasher = createHasher();
  const externalHash = await hasher.hash(xi);

  // canonize and hash proof
  const proofHash = await hashCanonizedProof({document, proof, options});

  // canonize and hash document
  const docCanon = await canonize(document, options);
  const docHash = await hasher.hash(stringToUtf8Bytes(docCanon));

  // current order of hashing: proof hash + document hash + external hash
  const hashConcat = concat(proofHash, docHash, externalHash);

  return hashConcat;
}

function concat(b1, b2, b3) {
  const rval = new Uint8Array(b1.length + b2.length + b3.length);
  rval.set(b1, 0);
  rval.set(b2, b1.length);
  rval.set(b3, b1.length + b2.length);
  return rval;
}