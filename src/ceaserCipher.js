function cipher(str, shift) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (ch <= "Z" && ch >= "A") {
      let code = ch.charCodeAt(0) - 65;
      let newCode = (code + shift) % 26;
      result += String.fromCharCode(newCode + 65);
    } else if (ch >= "a" && ch <= "z") {
      let code = ch.charCodeAt(0) - 97;
      let newCode = (code + shift + 26) % 26;
      result += String.fromCharCode(newCode + 97);
    } else {
      result += ch;
    }
  }
  return result;
}

export default cipher;
