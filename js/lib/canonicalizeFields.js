export const canonicalizeData = (data, index) => {
  let fields = data.split("\n")
  const bits = index.toString(2)

  let result = ""

  for(let i = 0; i < 22; i++) {
    if(bits[i] === "1") {
      result = result + fields[i] + "\n"
    }
  }

  return result
}