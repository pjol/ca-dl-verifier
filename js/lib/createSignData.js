import { aamva } from "@digitalbazaar/pdf417-dl-canonicalizer";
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