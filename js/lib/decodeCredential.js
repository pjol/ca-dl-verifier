import { decode } from "@digitalbazaar/cborld"
import { ecdsaMultikeyKeyPair } from "./pubkey.js"


export const VCBV1 = {
  "@context": {
    "@protected": true,
    "id": "@id",
    "type": "@type",
    "MachineReadableZone": "https://w3id.org/vc-barcodes#MachineReadableZone",
    "AamvaDriversLicenseScannableInformation": "https://w3id.org/vc-barcodes#AamvaDriversLicenseScannableInformation",
    "protectedComponentIndex": {
      "@id": "https://w3id.org/vc-barcodes#protectedComponentIndex",
      "@type": "https://w3id.org/security#multibase"
    },
    "OpticalBarcodeCredential": "https://w3id.org/vc-barcodes#OpticalBarcodeCredential",
    "TerseBitstringStatusListEntry": {
      "@id": "https://w3id.org/vc-barcodes#TerseBitstringStatusListEntry",
      "@context": {
        "@protected": true,
        "id": "@id",
        "type": "@type",
        "terseStatusListBaseUrl": {
          "@type": "@id",
          "@id": "https://w3id.org/vc-barcodes#terseStatusListBaseUrl"
        },
        "terseStatusListIndex": "https://w3id.org/vc-barcodes#terseStatusListIndex"
      }
    }
  }
}



// const CREDENTIALSV2 = await fetchJson('https://www.w3.org/ns/credentials/v2');
export const CREDENTIALSV2 = {
  "@context": {
    "@protected": true,

    "id": "@id",
    "type": "@type",

    "description": "https://schema.org/description",
    "digestMultibase": {
      "@id": "https://w3id.org/security#digestMultibase",
      "@type": "https://w3id.org/security#multibase"
    },
    "digestSRI": {
      "@id": "https://www.w3.org/2018/credentials#digestSRI",
      "@type": "https://www.w3.org/2018/credentials#sriString"
    },
    "mediaType": {
      "@id": "https://schema.org/encodingFormat"
    },
    "name": "https://schema.org/name",

    "VerifiableCredential": {
      "@id": "https://www.w3.org/2018/credentials#VerifiableCredential",
      "@context": {
        "@protected": true,

        "id": "@id",
        "type": "@type",

        "confidenceMethod": {
          "@id": "https://www.w3.org/2018/credentials#confidenceMethod",
          "@type": "@id"
        },
        "credentialSchema": {
          "@id": "https://www.w3.org/2018/credentials#credentialSchema",
          "@type": "@id"
        },
        "credentialStatus": {
          "@id": "https://www.w3.org/2018/credentials#credentialStatus",
          "@type": "@id"
        },
        "credentialSubject": {
          "@id": "https://www.w3.org/2018/credentials#credentialSubject",
          "@type": "@id"
        },
        "description": "https://schema.org/description",
        "evidence": {
          "@id": "https://www.w3.org/2018/credentials#evidence",
          "@type": "@id"
        },
        "issuer": {
          "@id": "https://www.w3.org/2018/credentials#issuer",
          "@type": "@id"
        },
        "name": "https://schema.org/name",
        "proof": {
          "@id": "https://w3id.org/security#proof",
          "@type": "@id",
          "@container": "@graph"
        },
        "refreshService": {
          "@id": "https://www.w3.org/2018/credentials#refreshService",
          "@type": "@id"
        },
        "relatedResource": {
          "@id": "https://www.w3.org/2018/credentials#relatedResource",
          "@type": "@id"
        },
        "renderMethod": {
          "@id": "https://www.w3.org/2018/credentials#renderMethod",
          "@type": "@id"
        },
        "termsOfUse": {
          "@id": "https://www.w3.org/2018/credentials#termsOfUse",
          "@type": "@id"
        },
        "validFrom": {
          "@id": "https://www.w3.org/2018/credentials#validFrom",
          "@type": "http://www.w3.org/2001/XMLSchema#dateTime"
        },
        "validUntil": {
          "@id": "https://www.w3.org/2018/credentials#validUntil",
          "@type": "http://www.w3.org/2001/XMLSchema#dateTime"
        }
      }
    },

    "EnvelopedVerifiableCredential":
      "https://www.w3.org/2018/credentials#EnvelopedVerifiableCredential",

    "VerifiablePresentation": {
      "@id": "https://www.w3.org/2018/credentials#VerifiablePresentation",
      "@context": {
        "@protected": true,

        "id": "@id",
        "type": "@type",

        "holder": {
          "@id": "https://www.w3.org/2018/credentials#holder",
          "@type": "@id"
        },
        "proof": {
          "@id": "https://w3id.org/security#proof",
          "@type": "@id",
          "@container": "@graph"
        },
        "termsOfUse": {
          "@id": "https://www.w3.org/2018/credentials#termsOfUse",
          "@type": "@id"
        },
        "verifiableCredential": {
          "@id": "https://www.w3.org/2018/credentials#verifiableCredential",
          "@type": "@id",
          "@container": "@graph",
          "@context": null
        }
      }
    },

    "EnvelopedVerifiablePresentation":
      "https://www.w3.org/2018/credentials#EnvelopedVerifiablePresentation",

    "JsonSchemaCredential":
      "https://www.w3.org/2018/credentials#JsonSchemaCredential",

    "JsonSchema": {
      "@id": "https://www.w3.org/2018/credentials#JsonSchema",
      "@context": {
        "@protected": true,

        "id": "@id",
        "type": "@type",

        "jsonSchema": {
          "@id": "https://www.w3.org/2018/credentials#jsonSchema",
          "@type": "@json"
        }
      }
    },

    "BitstringStatusListCredential":
      "https://www.w3.org/ns/credentials/status#BitstringStatusListCredential",

    "BitstringStatusList": {
      "@id": "https://www.w3.org/ns/credentials/status#BitstringStatusList",
      "@context": {
        "@protected": true,

        "id": "@id",
        "type": "@type",

        "encodedList": {
          "@id": "https://www.w3.org/ns/credentials/status#encodedList",
          "@type": "https://w3id.org/security#multibase"
        },
        "statusPurpose":
          "https://www.w3.org/ns/credentials/status#statusPurpose",
        "ttl": "https://www.w3.org/ns/credentials/status#ttl"
      }
    },

    "BitstringStatusListEntry": {
      "@id":
        "https://www.w3.org/ns/credentials/status#BitstringStatusListEntry",
      "@context": {
        "@protected": true,

        "id": "@id",
        "type": "@type",

        "statusListCredential": {
          "@id":
            "https://www.w3.org/ns/credentials/status#statusListCredential",
          "@type": "@id"
        },
        "statusListIndex":
          "https://www.w3.org/ns/credentials/status#statusListIndex",
        "statusPurpose":
          "https://www.w3.org/ns/credentials/status#statusPurpose",
        "statusMessage": {
          "@id": "https://www.w3.org/ns/credentials/status#statusMessage",
          "@context": {
            "@protected": true,

            "id": "@id",
            "type": "@type",

            "message": "https://www.w3.org/ns/credentials/status#message",
            "status": "https://www.w3.org/ns/credentials/status#status"
          }
        },
        "statusReference": {
          "@id": "https://www.w3.org/ns/credentials/status#statusReference",
          "@type": "@id"
        },
        "statusSize": {
          "@id": "https://www.w3.org/ns/credentials/status#statusSize",
          "@type": "https://www.w3.org/2001/XMLSchema#integer"
        }
      }
    },

    "DataIntegrityProof": {
      "@id": "https://w3id.org/security#DataIntegrityProof",
      "@context": {
        "@protected": true,

        "id": "@id",
        "type": "@type",

        "challenge": "https://w3id.org/security#challenge",
        "created": {
          "@id": "http://purl.org/dc/terms/created",
          "@type": "http://www.w3.org/2001/XMLSchema#dateTime"
        },
        "cryptosuite": {
          "@id": "https://w3id.org/security#cryptosuite",
          "@type": "https://w3id.org/security#cryptosuiteString"
        },
        "domain": "https://w3id.org/security#domain",
        "expires": {
          "@id": "https://w3id.org/security#expiration",
          "@type": "http://www.w3.org/2001/XMLSchema#dateTime"
        },
        "nonce": "https://w3id.org/security#nonce",
        "previousProof": {
          "@id": "https://w3id.org/security#previousProof",
          "@type": "@id"
        },
        "proofPurpose": {
          "@id": "https://w3id.org/security#proofPurpose",
          "@type": "@vocab",
          "@context": {
            "@protected": true,

            "id": "@id",
            "type": "@type",

            "assertionMethod": {
              "@id": "https://w3id.org/security#assertionMethod",
              "@type": "@id",
              "@container": "@set"
            },
            "authentication": {
              "@id": "https://w3id.org/security#authenticationMethod",
              "@type": "@id",
              "@container": "@set"
            },
            "capabilityDelegation": {
              "@id": "https://w3id.org/security#capabilityDelegationMethod",
              "@type": "@id",
              "@container": "@set"
            },
            "capabilityInvocation": {
              "@id": "https://w3id.org/security#capabilityInvocationMethod",
              "@type": "@id",
              "@container": "@set"
            },
            "keyAgreement": {
              "@id": "https://w3id.org/security#keyAgreementMethod",
              "@type": "@id",
              "@container": "@set"
            }
          }
        },
        "proofValue": {
          "@id": "https://w3id.org/security#proofValue",
          "@type": "https://w3id.org/security#multibase"
        },
        "verificationMethod": {
          "@id": "https://w3id.org/security#verificationMethod",
          "@type": "@id"
        }
      }
    },

    "...": {
      "@id": "https://www.iana.org/assignments/jwt#..."
    },
    "_sd": {
      "@id": "https://www.iana.org/assignments/jwt#_sd",
      "@type": "@json"
    },
    "_sd_alg": {
      "@id": "https://www.iana.org/assignments/jwt#_sd_alg"
    },
    "aud": {
      "@id": "https://www.iana.org/assignments/jwt#aud",
      "@type": "@id"
    },
    "cnf": {
      "@id": "https://www.iana.org/assignments/jwt#cnf",
      "@context": {
        "@protected": true,

        "kid": {
          "@id": "https://www.iana.org/assignments/jwt#kid",
          "@type": "@id"
        },
        "jwk": {
          "@id": "https://www.iana.org/assignments/jwt#jwk",
          "@type": "@json"
        }
      }
    },
    "exp": {
      "@id": "https://www.iana.org/assignments/jwt#exp",
      "@type": "https://www.w3.org/2001/XMLSchema#nonNegativeInteger"
    },
    "iat": {
      "@id": "https://www.iana.org/assignments/jwt#iat",
      "@type": "https://www.w3.org/2001/XMLSchema#nonNegativeInteger"
    },
    "iss": {
      "@id": "https://www.iana.org/assignments/jose#iss",
      "@type": "@id"
    },
    "jku": {
      "@id": "https://www.iana.org/assignments/jose#jku",
      "@type": "@id"
    },
    "kid": {
      "@id": "https://www.iana.org/assignments/jose#kid",
      "@type": "@id"
    },
    "nbf": {
      "@id": "https://www.iana.org/assignments/jwt#nbf",
      "@type": "https://www.w3.org/2001/XMLSchema#nonNegativeInteger"
    },
    "sub": {
      "@id": "https://www.iana.org/assignments/jose#sub",
      "@type": "@id"
    },
    "x5u": {
      "@id": "https://www.iana.org/assignments/jose#x5u",
      "@type": "@id"
    }
  }
}


export const decodeCredential = async (cborldBytes) => {
  const contextTable = new Map([
    ["https://www.w3.org/ns/credentials/v2"
      , 1],
    ["https://w3id.org/vc-barcodes/v1"
      , 2]
  ]);
  const cryptosuiteTable = new Map([
    ["ecdsa-xi-2023", 1]
  ]);
  const urlTable = new Map([
    ["did:web:credentials.dmv.ca.gov", 1],
    ["https://api.credentials.dmv.ca.gov/status/dlid/1/status-lists"
      , 2],
    ["https://api.credentials.dmv.ca.gov/status/dlid/2/status-lists"
      , 3],
    ["https://api.credentials.dmv.ca.gov/status/dlid/3/status-lists"
      , 4],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-1", 5],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-2", 6],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-3", 7],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-4", 8],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-5", 9],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-6", 10],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-7", 11],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-8", 12],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-9", 13],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-10", 14],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-11", 15],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-12", 16],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-13", 17],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-14", 18],
    ["did:web:credentials.dmv.ca.gov#vm-vcb-15", 19],
    ["did:web:uat-credentials.dmv.ca.gov", 20],
    ["https://api.uat-credentials.dmv.ca.gov/status/dlid/1/status-lists"
      , 21],
    ["did:web:uat-credentials.dmv.ca.gov#vm-vcb-1", 22],
    ["did:web:uat-credentials.dmv.ca.gov#vm-vcb-2", 23],
    ["did:web:uat-credentials.dmv.ca.gov#vm-vcb-3", 24],
    ["did:web:uat-credentials.dmv.ca.gov#vm-vcb-4", 25],
    ["did:web:uat-credentials.dmv.ca.gov#vm-vcb-5", 26],
    ["https://api.uat-credentials.dmv.ca.gov/status/dlid/2/status-lists"
      , 27],
    ["https://api.uat-credentials.dmv.ca.gov/status/dlid/3/status-lists"
      , 28]
  ]);

  const typeTable = new Map();
  typeTable.set('https://w3id.org/security#cryptosuiteString',
    cryptosuiteTable);
  typeTable.set('context', contextTable);
  typeTable.set('url', urlTable);
  const documentLoader = url => {
    if (url ===
      'https://www.w3.org/ns/credentials/v2') {
      return {
        contextUrl: null,
        document: CREDENTIALSV2,
        documentUrl: url
      };
    }
    if (url ===
      'https://w3id.org/vc-barcodes/v1') {
      return {
        contextUrl: null,
        document: VCBV1,
        documentUrl: url
      };
    }
    if (url === 'did:web:uat-credentials.dmv.ca.gov#vm-vcb-1') {
      return {
        contextUrl: null,
        document: ecdsaMultikeyKeyPair,
        documentUrl: url
      }
    }
    throw new Error(`Refused to load URL "${url}".`);
  };

  // use decode interface
  const jsonldDocument = await decode({
    cborldBytes,
    documentLoader: documentLoader,
    typeTableLoader: () => typeTable
  });

  return { jsonldDocument, documentLoader }
}