import { aamva } from "@digitalbazaar/pdf417-dl-canonicalizer";
import { canonicalizeData } from "../lib/canonicalizeFields.js"
import { decodeCredential } from "../lib/decodeCredential.js";
import { decodeComponentIndex } from "../lib/decodeComponentIndex.js"
import { parse } from "../lib/parse.js";
import { DataIntegrityProof } from '@digitalbazaar/data-integrity';
import { loader } from "../lib/loader.js";
import { ecdsaMultikeyKeyPair } from '../lib/pubkey.js';
import { createCryptosuite } from "@digitalbazaar/ecdsa-xi-2023-cryptosuite";
import { createSignData } from "../lib/createSignData.js"
import * as EcdsaMultikey from '@digitalbazaar/ecdsa-multikey';
import jsigs from 'jsonld-signatures';
import dotenv from "dotenv";

dotenv.config()

const {
  canonicalize,
  decode,
  hash
} = aamva;

const {purposes: {AssertionProofPurpose}} = jsigs;

const encoder = new TextEncoder();

const data1 = String(process.env.TEST_CRED)

const testDecodeAndVerify = async (data) => {
  const zceMatch = data.match(/ZCE([^\r\n]+)/);
  const zzzzaMatch = data.match(/ZZZZA([^\r\n]+)/)
  if (zceMatch === null && zzzzaMatch === null) {
    console.log("Match Null.")
    return
  }

  const match = zceMatch || zzzzaMatch
  const datab64 = match[1];
  const cborldBytes = Uint8Array.from(Buffer.from(datab64, 'base64'));
  const { jsonldDocument: credential, documentLoader: loader } = await decodeCredential(cborldBytes);

  const encoded = encoder.encode(data)

  const document = await parse({data: Uint8Array.from(Buffer.from(data)), selector: credential.credentialSubject.protectedComponentIndex})

  const index = decodeComponentIndex(credential.credentialSubject.protectedComponentIndex)
  const ordered = new TextDecoder("utf-8").decode(canonicalize({document}))
  const canonicalized = canonicalizeData(ordered, index)


  const hashed = await hash({document})

  const keyPair = await EcdsaMultikey.from({...ecdsaMultikeyKeyPair});

  const suite = new DataIntegrityProof({
    cryptosuite: createCryptosuite({extraInformation: canonicalized})
  })

  const result = await jsigs.verify(credential, {
    suite,
    purpose: new AssertionProofPurpose(),
    documentLoader: loader
  })

  // const signData = await createSignData({
  //   xi: canonicalized,
  //   document: credential,
  //   proof: credential.proof,
  //   documentLoader: loader
  // })

  console.log(result)
}
console.log("DATA 1:\n")
await testDecodeAndVerify(data1)
