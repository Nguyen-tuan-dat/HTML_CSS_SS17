const products = [
    { id: 1, name: "Bánh Chưng", price: 150000, img: "" },
    { id: 2, name: "Giò Lụa", price: 180000, img: "" },
    { id: 3, name: "Cành Đào", price: 500000, img: "" },
    { id: 4, name: "Mứt Tết", price: 120000, img: "" },
    { id: 5, name: "Lì Xì (Tệp)", price: 20000, img: "" },
    { id: 6, name: "Dưa Hấu", price: 60000, img: "" }
];

let cart = [];
function loadCart() {
    let data = localStorage.getItem("cart");
    if(data){
        cart = JSON.parse(data);
    } else {
        cart = [];
    }
    
}


