package main

import (
	"crypto/sha256"
	"fmt"
)

func main() {

	str := "DACJOHN\nDAQ987654321\nDCSSMITH\n"

	sum := sha256.Sum256([]byte(str))

	bytes := []byte{188, 38, 200, 146, 227, 213, 90, 250,
		50, 18, 126, 254, 47, 177, 91, 23,
		64, 129, 104, 223, 136, 81, 116, 67,
		136, 125, 137, 165, 117, 63, 152, 207}

	fmt.Println([]byte(str))
	fmt.Println(sum)
	fmt.Println(sha256.Sum256(sum[:]))
	fmt.Println(string(bytes))
}
