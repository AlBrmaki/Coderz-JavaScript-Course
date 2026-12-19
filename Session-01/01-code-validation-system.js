function validateCode(code) {
  code = code.trim();
  let serial = code.slice(3, 6);
  let check = code[7];
  let validation =
    (Number(serial[0]) * 1 + Number(serial[1]) * 2 + Number(serial[2]) * 3) %
    10;

  if (code.length !== 8) {
    return "Invalid Format";
  }

  let course = code.slice(0, 2);

  if (course !== "JS" && course !== "CS") {
    return "Invalid Format";
  }

  if (code[2] !== "-" || code[6] !== "-") {
    return "Invalid Format";
  }

  if (isNaN(Number(serial)) || isNaN(Number(check))) {
    return "Invalid Format";
  }

  if (serial === "000") {
    return "Invalid Format";
  }

  if (validation !== Number(check)) {
    return "Invalid Check Digit";
  }

  return "Valid";
}
