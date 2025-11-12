import { aamva } from "@digitalbazaar/pdf417-dl-canonicalizer"
const {
  decode,
  select
} = aamva;


export async function parse({data, selector} = {}) {
  selector = {
    ...selector,
    subfile: ['87']
  };
  const object = decode({data});
  return select({object, selector});
}