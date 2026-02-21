const generateBtn = document.getElementById("generate");
const lengthInput = document.getElementById("total_char");
const checkboxes = document.querySelectorAll(
  ".attributes input[type='checkbox']",
);
const passwordBox = document.querySelector(".show input");

generateBtn.addEventListener("click", () => {
  const len = parseInt(lengthInput.value);

  const hasUppercase = checkboxes[0].checked;
  const hasLowercase = checkboxes[1].checked;
  const hasLetters = checkboxes[2].checked;
  const hasNumbers = checkboxes[3].checked;

  const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerChars = "abcdefghijklmnopqrstuvwxyz";
  const letterChars = "~!@#$%^&*()_+/";
  const numberChars = "0123456789";

  let allowedTypes = [];
  let passwordArray = [];

  // Add selected character sets
  if (hasUppercase) allowedTypes.push(upperChars);
  if (hasLowercase) allowedTypes.push(lowerChars);
  if (hasLetters) allowedTypes.push(letterChars);
  if (hasNumbers) allowedTypes.push(numberChars);

  if (allowedTypes.length === 0) {
    alert("Please select at least one option!");
    return;
  }

  // 1️⃣ Guarantee at least one character from each selected type
  allowedTypes.forEach((type) => {
    passwordArray.push(getRandomChar(type));
  });

  // 2️⃣ Fill remaining length
  while (passwordArray.length < len) {
    const randomType =
      allowedTypes[Math.floor(Math.random() * allowedTypes.length)];
    passwordArray.push(getRandomChar(randomType));
  }

  // 3️⃣ Shuffle password (Fisher-Yates)
  passwordArray = shuffleArray(passwordArray);

  // 4️⃣ Show result
  passwordBox.value = passwordArray.join("");
});

// Helper function to get random character
function getRandomChar(str) {
  return str[Math.floor(Math.random() * str.length)];
}

// Fisher-Yates Shuffle
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
