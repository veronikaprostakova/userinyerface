
// Generation of a random email with the mandatory part “test”
function generateEmail() {
  const randomPart = Math.random().toString(36).substring(2, 8); 
  return `test${randomPart}`;
}

// Generating a random valid password
function generatePassword(email) {
  const numerals = '0123456789';
  const capitals = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const cyrillics = 'абвгдеёжзийклмн';

  const emailLetters = email.match(/[a-zA-Z]/g); 
  const emailChar = emailLetters[Math.floor(Math.random() * emailLetters.length)];

  const requiredChars = [
    emailChar,                                                  
    capitals[Math.floor(Math.random() * capitals.length)],     
    numerals[Math.floor(Math.random() * numerals.length)],     
    cyrillics[Math.floor(Math.random() * cyrillics.length)],  
  ];

  const allChars = lowercase + capitals + numerals;
  const remainingLength = 10 - requiredChars.length;

  for (let i = 0; i < remainingLength; i++) {
    requiredChars.push(allChars[Math.floor(Math.random() * allChars.length)]);
  }

  const shuffled = requiredChars.sort(() => Math.random() - 0.5);

  return shuffled.join('');
}

export { generateEmail, generatePassword };
