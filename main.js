let randomSon = Math.floor(Math.random() * 100) + 1;
alert("sizda hozir random son chiqishni boshlaydi")
alert("Random orqali chiqqan son: " + randomSon);
alert("Endi biz uni 2 ga ko‘paytiramiz va bo‘lamiz");
let kopaytma = randomSon * 2;
let bolinma = Math.floor(randomSon / 2);
let qoldiq = randomSon % 2;
alert(
  randomSon + " × 2 = " + kopaytma + "\n" +
  randomSon + " ÷ 2 = " + bolinma + " (butun qismi)\n" +
  randomSon + " % 2 = " + qoldiq + " (qoldiq)"
);
alert("Hisoblashlar tugadi!");
