  

let n = 20;
let positive = false;
if (n % 2 === 0) {
    console.log(n + " Chẵn");
}
else {
    console.log(n + " Lẻ");
}

if (n > 0) {
    console.log(n + " Số dương");
    positive = true;
}       
else if (n < 0) {
    console.log(n + " Số âm");
}
else {
    console.log(n + " Là số 0");
}

if (positive) {
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
}
else {
    console.log("Giá trị n không hợp lệ để tạo dãy số");
}
